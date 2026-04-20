"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import ComponentPage from "../ComponentPage"

export default function CardPage() {
  return (
    <ComponentPage
      title="Card"
      description="Versatile container component for grouping related content with consistent styling."
    >
      {/* Basic Card */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Basic Card</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is the card content. Add any components here.</p>
            </CardContent>
            <CardFooter>
              <Button>Action</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Simple Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>A minimal card with just content.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>No Footer Card</CardTitle>
              <CardDescription>Without footer section</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Content without a footer action.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Product Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Product Cards</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Standard Product Card */}
          <Card className="overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-primary/40 relative">
              <Badge className="absolute top-3 left-3">New</Badge>
            </div>
            <CardHeader>
              <CardTitle>Lace Bodysuit</CardTitle>
              <CardDescription>Elegant collection</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">R$ 149,90</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button className="flex-1">Add to Cart</Button>
              <Button variant="outline" size="icon">♡</Button>
            </CardFooter>
          </Card>

          {/* Sale Product Card */}
          <Card className="overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-br from-orange-200 to-red-200 relative">
              <Badge variant="sale" className="absolute top-3 left-3">Sale</Badge>
            </div>
            <CardHeader>
              <CardTitle>Summer Bikini Set</CardTitle>
              <CardDescription>Beachwear collection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 items-center">
                <p className="text-2xl font-bold text-primary">R$ 99,90</p>
                <p className="text-sm text-muted-foreground line-through">R$ 149,90</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Shop Now</Button>
            </CardFooter>
          </Card>

          {/* Premium Product Card */}
          <Card className="overflow-hidden">
            <div className="aspect-[3/4] bg-gradient-to-br from-purple-200 to-pink-200 relative">
              <Badge variant="exclusive" className="absolute top-3 left-3">Exclusive</Badge>
            </div>
            <CardHeader>
              <CardTitle>Premium Silk Robe</CardTitle>
              <CardDescription>Luxury line</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">R$ 399,90</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View Details</Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Feature Cards</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-4">🚚</div>
              <CardTitle>Free Shipping</CardTitle>
              <CardDescription>On orders over R$ 299</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-4">💳</div>
              <CardTitle>Secure Payment</CardTitle>
              <CardDescription>All major cards accepted</CardDescription>
            </CardHeader>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="text-4xl mb-4">↩️</div>
              <CardTitle>Easy Returns</CardTitle>
              <CardDescription>30-day return policy</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Interactive Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Interactive States</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <CardHeader>
              <CardTitle>Hover Effect</CardTitle>
              <CardDescription>This card lifts on hover</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Great for clickable cards and navigation.</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary hover:bg-primary/5 transition-colors cursor-pointer">
            <CardHeader>
              <CardTitle>Border Highlight</CardTitle>
              <CardDescription>Changes on interaction</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Perfect for selection states.</p>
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
{`import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

// Basic card
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
  <CardFooter>
    Footer actions
  </CardFooter>
</Card>`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </ComponentPage>
  )
}
