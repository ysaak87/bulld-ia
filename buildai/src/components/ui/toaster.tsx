"use client"

import * as React from "react"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

const TOAST_LIMIT = 3
const TOAST_REMOVE_DELAY = 5000

type ToastType = {
  id: string
  title?: string
  description?: string
  variant?: "default" | "destructive" | "success"
}

let toastCount = 0
let listeners: ((toasts: ToastType[]) => void)[] = []
let memoryToasts: ToastType[] = []

function dispatch(toasts: ToastType[]) {
  memoryToasts = toasts
  listeners.forEach(l => l(toasts))
}

export function toast({ title, description, variant = "default" }: Omit<ToastType, "id">) {
  const id = String(++toastCount)
  dispatch([...memoryToasts, { id, title, description, variant }].slice(-TOAST_LIMIT))
  setTimeout(() => {
    dispatch(memoryToasts.filter(t => t.id !== id))
  }, TOAST_REMOVE_DELAY)
}

export function Toaster() {
  const [toasts, setToasts] = React.useState<ToastType[]>([])

  React.useEffect(() => {
    listeners.push(setToasts)
    return () => { listeners = listeners.filter(l => l !== setToasts) }
  }, [])

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, variant }) => (
        <Toast key={id} variant={variant}>
          <div className="grid gap-1">
            {title && <ToastTitle>{title}</ToastTitle>}
            {description && <ToastDescription>{description}</ToastDescription>}
          </div>
          <ToastClose />
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  )
}
