import { useState } from 'react'

export const useToast = () => {
  const [toasts, setToasts] = useState<Array<{
    id: string
    title: string
    description: string
    variant?: 'default' | 'destructive'
  }>>( [])

  const toast = (props: {
    title: string
    description: string
    variant?: 'default' | 'destructive'
  }) => {
    const id = Math.random().toString(36).substr(2, 9)
    setToasts((prev) => [
      ...prev,
      { id, title: props.title, description: props.description, variant: props.variant },
    ])
    // Auto-remove after 5 seconds
    const timeout = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 5000)
    return id
  }

  return { toast }
}