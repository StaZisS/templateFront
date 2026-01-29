import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui'

const stack = [
  { name: 'React 18', description: 'Modern React with hooks and concurrent features' },
  { name: 'TypeScript', description: 'Full type safety with strict mode' },
  { name: 'Vite', description: 'Next-generation frontend build tool' },
  { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
  { name: 'shadcn/ui', description: 'Accessible component library built on Radix' },
  { name: 'TanStack Router', description: 'Type-safe routing for React' },
  { name: 'TanStack Query', description: 'Powerful data synchronization' },
  { name: 'Zustand', description: 'Lightweight state management' },
]

export function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-bold">About This Template</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          This template provides a solid foundation for building modern web applications with best
          practices and a scalable architecture.
        </p>

        <h2 className="mb-6 text-2xl font-bold">Tech Stack</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {stack.map((tech) => (
            <Card key={tech.name}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{tech.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{tech.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="mb-4 mt-12 text-2xl font-bold">Project Structure</h2>
        <Card>
          <CardContent className="pt-6">
            <pre className="overflow-x-auto text-sm">
              {`src/
├── app/                # App entry, router, providers
│   ├── main.tsx
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
├── features/           # Feature modules
├── layouts/            # Layout components
├── pages/              # Page components
└── shared/             # Shared utilities
    ├── components/ui/  # UI components
    ├── hooks/          # Custom hooks
    ├── lib/            # Utilities
    └── styles/         # Global styles`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
