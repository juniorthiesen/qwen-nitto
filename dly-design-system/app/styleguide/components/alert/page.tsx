"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ComponentPage from "../ComponentPage"

export default function AlertPage() {
  return (
    <ComponentPage
      title="Alert"
      description="Feedback messages to inform users about important information, warnings, or errors."
    >
      {/* Variants */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Variants</h2>
        <div className="space-y-4">
          <Alert>
            <AlertTitle>Default Alert</AlertTitle>
            <AlertDescription>This is a standard informational message.</AlertDescription>
          </Alert>

          <Alert variant="success">
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>Your order has been placed successfully.</AlertDescription>
          </Alert>

          <Alert variant="warning">
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>Please review your cart before checkout.</AlertDescription>
          </Alert>

          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Something went wrong. Please try again.</AlertDescription>
          </Alert>

          <Alert variant="info">
            <AlertTitle>Information</AlertTitle>
            <AlertDescription>New collection launching next week. Stay tuned!</AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Usage Examples */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Usage Examples</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Form Success</CardTitle>
              <CardDescription>After successful form submission</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="success">
                <AlertTitle>Profile Updated</AlertTitle>
                <AlertDescription>Your changes have been saved successfully.</AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cart Warning</CardTitle>
              <CardDescription>Low stock notification</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="warning">
                <AlertTitle>Low Stock</AlertTitle>
                <AlertDescription>Only 2 items left in your size. Order soon!</AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Error</CardTitle>
              <CardDescription>Payment processing failed</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="destructive">
                <AlertTitle>Payment Failed</AlertTitle>
                <AlertDescription>Please check your card details and try again.</AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Promotional Info</CardTitle>
              <CardDescription>Special offer announcement</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert variant="info">
                <AlertTitle>Free Shipping</AlertTitle>
                <AlertDescription>Spend R$ 299 more to get free shipping on your order.</AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Without Title */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Without Title</h2>
        <Card>
          <CardHeader>
            <CardTitle>Simple Alerts</CardTitle>
            <CardDescription>Alerts with description only</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertDescription>This alert has no title, just the description message.</AlertDescription>
            </Alert>

            <Alert variant="success">
              <AlertDescription>Payment processed successfully. Check your email for confirmation.</AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </section>

      {/* Code Example */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Implementation</h2>
        <Card>
          <CardContent className="pt-6">
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"

// Basic alert
<Alert>
  <AlertTitle>Title</AlertTitle>
  <AlertDescription>Description text here.</AlertDescription>
</Alert>

// With variants
<Alert variant="success">
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>Operation completed.</AlertDescription>
</Alert>

<Alert variant="warning">
  <AlertTitle>Warning</AlertTitle>
  <AlertDescription>Be careful.</AlertDescription>
</Alert>

<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>

// Without title
<Alert>
  <AlertDescription>Simple message without title.</AlertDescription>
</Alert>`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </ComponentPage>
  )
}
