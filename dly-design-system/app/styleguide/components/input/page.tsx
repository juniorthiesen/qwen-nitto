"use client"

import { Input, Label } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert } from "@/components/ui/alert"
import ComponentPage from "../ComponentPage"

export default function InputPage() {
  return (
    <ComponentPage
      title="Input"
      description="Form input fields for collecting user data with various states and validations."
    >
      {/* Basic Inputs */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Basic Inputs</h2>
        <Card>
          <CardHeader>
            <CardTitle>Standard Input Fields</CardTitle>
            <CardDescription>Common input types for forms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 max-w-md">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="seu@email.com" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" type="text" placeholder="Maria Silva" />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Input States */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Input States</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Disabled State</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div>
                <Label htmlFor="disabled-input">Disabled Input</Label>
                <Input id="disabled-input" disabled placeholder="Cannot edit" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Error State</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-w-md">
              <div>
                <Label htmlFor="error-input" className="text-destructive">Invalid Email</Label>
                <Input 
                  id="error-input" 
                  type="email" 
                  defaultValue="invalid-email"
                  className="border-destructive focus-visible:ring-destructive"
                />
                <p className="text-xs text-destructive mt-1">Please enter a valid email address</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* With Helper Text */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">With Helper Text</h2>
        <Card>
          <CardHeader>
            <CardTitle>Inputs with Guidance</CardTitle>
            <CardDescription>Helper text for better UX</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 max-w-md">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input id="username" placeholder="Choose a username" />
              <p className="text-xs text-muted-foreground mt-1">
                Only letters, numbers, and underscores allowed
              </p>
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="(00) 00000-0000" />
              <p className="text-xs text-muted-foreground mt-1">
                We'll send you order updates via WhatsApp
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Form Example */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Complete Form Example</h2>
        <Card>
          <CardHeader>
            <CardTitle>Newsletter Signup</CardTitle>
            <CardDescription>Collect customer information</CardDescription>
          </CardHeader>
          <CardContent className="max-w-md space-y-4">
            <Alert variant="info">
              <p className="text-sm">Get 10% off your first purchase when you sign up!</p>
            </Alert>
            
            <div>
              <Label htmlFor="form-name">Full Name</Label>
              <Input id="form-name" placeholder="Maria Silva" />
            </div>
            
            <div>
              <Label htmlFor="form-email">Email Address</Label>
              <Input id="form-email" type="email" placeholder="maria@example.com" />
            </div>
            
            <div>
              <Label htmlFor="form-birthday">Birthday (Optional)</Label>
              <Input id="form-birthday" type="date" />
            </div>

            <Button className="w-full">Sign Up & Get Discount</Button>
            
            <p className="text-xs text-muted-foreground text-center">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Search Input */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Search Input</h2>
        <Card>
          <CardHeader>
            <CardTitle>Product Search</CardTitle>
          </CardHeader>
          <CardContent className="max-w-md">
            <div className="relative">
              <Input 
                type="search" 
                placeholder="Search products..." 
                className="pl-10"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                🔍
              </span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Code Example */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Implementation</h2>
        <Card>
          <CardContent className="pt-6">
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`import { Input, Label } from "@/components/ui/input"

// Basic input with label
<div>
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="email@example.com" />
</div>

// Disabled state
<Input disabled placeholder="Cannot edit" />

// Error state
<Input 
  className="border-destructive focus-visible:ring-destructive"
/>
<p className="text-xs text-destructive">Error message</p>

// With helper text
<Input placeholder="Username" />
<p className="text-xs text-muted-foreground">Helper text</p>`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </ComponentPage>
  )
}
