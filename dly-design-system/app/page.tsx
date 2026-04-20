import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted">
      <div className="text-center space-y-8 p-8 max-w-2xl">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-primary">DLY Design System</h1>
          <p className="text-xl text-muted-foreground">
            Modern design system for DLY - Lingeries e Moda Praia
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/styleguide"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary rounded-lg hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            View Styleguide
          </Link>
          
          <Link 
            href="/styleguide/components/button"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-all duration-200"
          >
            Browse Components
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
          <StatCard number="5" label="Components" />
          <StatCard number="8" label="Colors" />
          <StatCard number="7" label="Typography" />
          <StatCard number="∞" label="Possibilities" />
        </div>
      </div>
    </div>
  )
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="space-y-1">
      <p className="text-3xl font-bold text-primary">{number}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
