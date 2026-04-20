"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ComponentPage from "../ComponentPage"

export default function BadgePage() {
  return (
    <ComponentPage
      title="Badge"
      description="Small status indicators and labels for categorization and emphasis."
    >
      {/* Variants */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Variants</h2>
        <Card>
          <CardHeader>
            <CardTitle>All Badge Variants</CardTitle>
            <CardDescription>Different styles for different contexts</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </CardContent>
        </Card>
      </section>

      {/* E-commerce Badges */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">E-commerce Badges</h2>
        <Card>
          <CardHeader>
            <CardTitle>Product Status Badges</CardTitle>
            <CardDescription>Special badges for product labeling</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            <Badge variant="new">New Arrival</Badge>
            <Badge variant="sale">Sale</Badge>
            <Badge variant="exclusive">Exclusive</Badge>
          </CardContent>
        </Card>
      </section>

      {/* Usage Examples */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Usage Examples</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Product Card Badge</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-[3/4] bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg overflow-hidden">
                <Badge className="absolute top-3 left-3">New</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Category Tags</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge variant="secondary">Lingerie</Badge>
              <Badge variant="secondary">Beachwear</Badge>
              <Badge variant="secondary">Sleepwear</Badge>
              <Badge variant="secondary">Accessories</Badge>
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
{`import { Badge } from "@/components/ui/badge"

// Basic badge
<Badge>New</Badge>

// With variant
<Badge variant="sale">Sale</Badge>
<Badge variant="new">New Arrival</Badge>
<Badge variant="exclusive">Exclusive</Badge>

// Outline style
<Badge variant="outline">Outline</Badge>`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </ComponentPage>
  )
}
