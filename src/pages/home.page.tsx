import { Link } from '@tanstack/react-router'
import { ArrowRight, Layers, Palette, Zap } from 'lucide-react'
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui'
import { ROUTES } from '@/shared/constants/routes'

const features = [
  {
    icon: Zap,
    title: 'Fast Development',
    description: 'Vite + React + SWC for lightning-fast builds and hot module replacement.',
  },
  {
    icon: Palette,
    title: 'Beautiful UI',
    description: 'Tailwind CSS + shadcn/ui components for consistent and customizable design.',
  },
  {
    icon: Layers,
    title: 'Modular Architecture',
    description: 'Feature-based structure for scalable and maintainable codebase.',
  },
]

export function HomePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl">
          React Project Template
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          A modern, production-ready template with React, TypeScript, Vite, Tailwind CSS, and
          shadcn/ui. Start building your next project in seconds.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link to={ROUTES.ABOUT}>
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold">Features</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
