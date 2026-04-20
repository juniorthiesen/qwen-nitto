import React from "react"
import { cn } from "@/lib/utils"

interface ComponentPageProps {
  title: string
  description: string
  children: React.ReactNode
}

export default function ComponentPage({ 
  title, 
  description, 
  children 
}: ComponentPageProps) {
  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-primary">{title}</h1>
        <p className="text-muted-foreground text-lg">{description}</p>
      </div>
      {children}
    </div>
  )
}
