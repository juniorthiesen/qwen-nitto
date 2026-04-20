"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input, Label } from "@/components/ui/input"

export default function StyleguidePage() {
  return (
    <div className="p-8 max-w-6xl">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-primary">Design Tokens</h1>
        <p className="text-muted-foreground text-lg">
          Complete design system for DLY - Lingeries e Moda Praia
        </p>
      </div>

      {/* Colors Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Color Palette</h2>
        
        {/* Primary Colors */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Primary Colors</h3>
          <div className="grid grid-cols-5 gap-4">
            <ColorSwatch name="50" value="#FDE8EC" hsl="350 80% 95%" />
            <ColorSwatch name="100" value="#F9B4C4" hsl="350 80% 85%" />
            <ColorSwatch name="200" value="#F4809D" hsl="350 80% 75%" />
            <ColorSwatch name="300" value="#E85D75" hsl="350 80% 64%" isPrimary />
            <ColorSwatch name="400" value="#C4455E" hsl="350 65% 52%" />
          </div>
        </div>

        {/* Neutral Colors */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Neutral Colors</h3>
          <div className="grid grid-cols-9 gap-4">
            <ColorSwatch name="50" value="#FAFAFA" hsl="340 10% 98%" />
            <ColorSwatch name="100" value="#F5F5F5" hsl="340 10% 96%" />
            <ColorSwatch name="200" value="#EEEEEE" hsl="340 10% 93%" />
            <ColorSwatch name="300" value="#E0E0E0" hsl="340 10% 88%" />
            <ColorSwatch name="400" value="#BDBDBD" hsl="340 8% 74%" />
            <ColorSwatch name="500" value="#9E9E9E" hsl="340 8% 62%" />
            <ColorSwatch name="600" value="#757575" hsl="340 8% 46%" />
            <ColorSwatch name="700" value="#616161" hsl="340 8% 38%" />
            <ColorSwatch name="800" value="#424242" hsl="340 8% 26%" />
          </div>
        </div>

        {/* Semantic Colors */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Semantic Colors</h3>
          <div className="grid grid-cols-4 gap-4">
            <ColorSwatch name="Success" value="#00B894" hsl="160 100% 36%" />
            <ColorSwatch name="Warning" value="#FDCB6E" hsl="40 90% 60%" />
            <ColorSwatch name="Error" value="#D63031" hsl="355 65% 52%" />
            <ColorSwatch name="Info" value="#0984E3" hsl="210 90% 46%" />
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Typography</h2>
        
        <div className="space-y-4">
          <TypographySample variant="display" text="Display 48px - Nova Coleção Verão 2026" />
          <TypographySample variant="h1" text="Heading 1 - Lançamentos Exclusivos" />
          <TypographySample variant="h2" text="Heading 2 - Conforto e Elegância" />
          <TypographySample variant="h3" text="Heading 3 - Peças que Celebram Você" />
          <TypographySample variant="h4" text="Heading 4 - Detalhes Importantes" />
          <TypographySample variant="body" text="Body text - Descubra peças que celebram sua feminilidade com conforto e estilo." />
          <TypographySample variant="small" text="Small text - Disponível em várias cores e tamanhos." />
          <TypographySample variant="caption" text="Caption text - Frete grátis para compras acima de R$ 299" />
        </div>
      </section>

      {/* Border Radius Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Border Radius</h2>
        <div className="flex gap-6 items-end">
          <RadiusSample radius="rounded-none" label="none" />
          <RadiusSample radius="rounded-sm" label="sm (4px)" />
          <RadiusSample radius="rounded-md" label="md (8px)" />
          <RadiusSample radius="rounded-lg" label="lg (12px)" />
          <RadiusSample radius="rounded-xl" label="xl (16px)" />
          <RadiusSample radius="rounded-2xl" label="2xl (24px)" />
          <RadiusSample radius="rounded-full" label="full" />
        </div>
      </section>

      {/* Shadows Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Shadows</h2>
        <div className="grid grid-cols-5 gap-6">
          <ShadowSample shadow="shadow-sm" label="sm" />
          <ShadowSample shadow="shadow-md" label="md" />
          <ShadowSample shadow="shadow-lg" label="lg" />
          <ShadowSample shadow="shadow-xl" label="xl" />
          <ShadowSample shadow="shadow-2xl" label="2xl" />
        </div>
      </section>

      {/* Components Preview Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Components Preview</h2>
        
        {/* Buttons */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Buttons</h3>
          <div className="flex flex-wrap gap-4">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        {/* Badges */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Badges</h3>
          <div className="flex flex-wrap gap-4">
            <Badge>New</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="new">New Arrival</Badge>
            <Badge variant="sale">Sale</Badge>
            <Badge variant="exclusive">Exclusive</Badge>
          </div>
        </div>

        {/* Cards */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Card</CardTitle>
                <CardDescription>Elegant lingerie collection</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-[3/4] bg-muted rounded-lg mb-4"></div>
                <p className="text-2xl font-bold text-primary">R$ 149,90</p>
              </CardContent>
              <CardFooter className="gap-2">
                <Button className="flex-1">Add to Cart</Button>
                <Button variant="outline" size="icon">♡</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <Badge variant="sale" className="w-fit mb-2">Sale</Badge>
                <CardTitle>Summer Collection</CardTitle>
                <CardDescription>Beachwear essentials</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-primary/40 rounded-lg mb-4"></div>
                <div className="flex gap-2 items-center">
                  <p className="text-2xl font-bold text-primary">R$ 99,90</p>
                  <p className="text-sm text-muted-foreground line-through">R$ 149,90</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Shop Now</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <Badge variant="exclusive" className="w-fit mb-2">Exclusive</Badge>
                <CardTitle>Premium Line</CardTitle>
                <CardDescription>Luxury pieces</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-[3/4] bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg mb-4"></div>
                <p className="text-2xl font-bold text-primary">R$ 299,90</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="outline">View Details</Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        {/* Alerts */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Alerts</h3>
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
          </div>
        </div>

        {/* Inputs */}
        <div className="mb-8">
          <h3 className="text-lg font-medium mb-4">Input Fields</h3>
          <div className="max-w-md space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="seu@email.com" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
          </div>
        </div>
      </section>

      {/* Spacing Section */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Spacing Scale</h2>
        <div className="flex flex-wrap gap-2 items-end">
          <SpacingSample size={1} pixels={4} />
          <SpacingSample size={2} pixels={8} />
          <SpacingSample size={3} pixels={12} />
          <SpacingSample size={4} pixels={16} />
          <SpacingSample size={5} pixels={20} />
          <SpacingSample size={6} pixels={24} />
          <SpacingSample size={8} pixels={32} />
          <SpacingSample size={10} pixels={40} />
          <SpacingSample size={12} pixels={48} />
        </div>
      </section>
    </div>
  )
}

// Helper Components
function ColorSwatch({ 
  value, 
  name, 
  hsl, 
  isPrimary = false 
}: { 
  value: string
  name: string
  hsl: string
  isPrimary?: boolean
}) {
  return (
    <div className="space-y-2">
      <div 
        className={`h-20 rounded-lg border-2 ${isPrimary ? 'border-primary ring-2 ring-primary/20' : 'border-gray-200'}`}
        style={{ backgroundColor: value }}
      />
      <div>
        <p className="font-medium text-sm">{name}</p>
        <p className="text-xs text-muted-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{hsl}</p>
      </div>
    </div>
  )
}

function TypographySample({ 
  variant, 
  text 
}: { 
  variant: string
  text: string
}) {
  const variants: Record<string, string> = {
    display: "text-4xl font-bold",
    h1: "text-3xl font-bold",
    h2: "text-2xl font-semibold",
    h3: "text-xl font-semibold",
    h4: "text-lg font-medium",
    body: "text-base",
    small: "text-sm",
    caption: "text-xs text-muted-foreground",
  }

  return (
    <div className="space-y-1">
      <p className={variants[variant]}>{text}</p>
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{variant}</p>
    </div>
  )
}

function RadiusSample({ 
  radius, 
  label 
}: { 
  radius: string
  label: string
}) {
  return (
    <div className="text-center space-y-2">
      <div className={`h-16 w-16 bg-primary ${radius} mx-auto`} />
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

function ShadowSample({ 
  shadow, 
  label 
}: { 
  shadow: string
  label: string
}) {
  return (
    <div className="text-center space-y-2">
      <div className={`h-16 w-16 bg-white rounded-lg ${shadow}`} />
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  )
}

function SpacingSample({ 
  size, 
  pixels 
}: { 
  size: number
  pixels: number
}) {
  return (
    <div className="text-center space-y-1">
      <div 
        className="bg-primary rounded"
        style={{ width: `${pixels}px`, height: `${pixels}px` }}
      />
      <p className="text-xs text-muted-foreground">{size} ({pixels}px)</p>
    </div>
  )
}
