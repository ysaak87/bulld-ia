import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createAdminClient } from '@/lib/supabase/server'
import { PLANS } from '@/types'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const sig = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err: any) {
    console.error('Webhook signature error:', err.message)
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  const supabase = createAdminClient()

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const { userId, planId, credits } = session.metadata || {}

      if (!userId || !planId) break

      const creditsAmount = Number(credits)
      const plan = PLANS.find(p => p.id === planId)
      const priceInCents = plan?.price || 0

      // Record transaction
      await supabase.from('transactions').insert({
        user_id: userId,
        amount: priceInCents,
        credits: creditsAmount === -1 ? 999999 : creditsAmount,
        plan: planId,
        stripe_id: session.id,
        status: 'completed',
      })

      // Add credits to user
      const { data: currentCredits } = await supabase
        .from('credits')
        .select('balance')
        .eq('user_id', userId)
        .single()

      if (currentCredits) {
        const newBalance = creditsAmount === -1
          ? 999999 // "unlimited"
          : currentCredits.balance + creditsAmount

        await supabase
          .from('credits')
          .update({ balance: newBalance })
          .eq('user_id', userId)
      }

      console.log(`✅ Payment complete: user ${userId}, plan ${planId}, credits ${creditsAmount}`)
      break
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice
      console.log(`❌ Payment failed for customer: ${invoice.customer}`)
      break
    }

    default:
      console.log(`Unhandled event type: ${event.type}`)
  }

  return NextResponse.json({ received: true })
}
