"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ComponentPage from "./ComponentPage"

export default function ButtonPage() {
  return (
    <ComponentPage
      title="Button"
      description="Interactive button component for user actions. Supports multiple variants and sizes."
    >
      {/* Variants */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Variants</h2>
        <Card>
          <CardHeader>
            <CardTitle>All Button Variants</CardTitle>
            <CardDescription>Different styles for different contexts</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive">Destructive</Button>
          </CardContent>
        </Card>
      </section>

      {/* Sizes */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Sizes</h2>
        <Card>
          <CardHeader>
            <CardTitle>Button Sizes</CardTitle>
            <CardDescription>Three size options for different layouts</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-end gap-4">
            <Button size="sm">Small</Button>
            <Button>Medium (Default)</Button>
            <Button size="lg">Large</Button>
          </CardContent>
        </Card>
      </section>

      {/* With Icons */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">With Icons</h2>
        <Card>
          <CardHeader>
            <CardTitle>Icon Buttons</CardTitle>
            <CardDescription>Buttons with icon elements</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button>
              <span className="mr-2">🛒</span> Add to Cart
            </Button>
            <Button variant="outline">
              <span className="mr-2">❤️</span> Wishlist
            </Button>
            <Button size="icon">🔍</Button>
            <Button size="icon" variant="secondary">⚙️</Button>
          </CardContent>
        </Card>
      </section>

      {/* States */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">States</h2>
        <Card>
          <CardHeader>
            <CardTitle>Button States</CardTitle>
            <CardDescription>Disabled and loading states</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>Disabled Secondary</Button>
          </CardContent>
        </Card>
      </section>

      {/* Usage Examples */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Usage Examples</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>E-commerce CTA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button size="lg" className="w-full">
                Add to Bag - R$ 149,90
              </Button>
              <Button variant="outline" className="w-full">
                View Size Guide
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form Actions</CardTitle>
            </CardHeader>
            <CardContent className="flex gap-4">
              <Button>Save Changes</Button>
              <Button variant="ghost">Cancel</Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Code Example */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Implementation</h2>
        <Card>
          <CardContent className="pt-6">
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
{`import { Button } from "@/components/ui/button"

// Basic usage
<Button>Click me</Button>

// With variant
<Button variant="outline">Outline</Button>

// With size
<Button size="lg">Large Button</Button>

// Disabled state
<Button disabled>Disabled</Button>`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </ComponentPage>
  )
}
