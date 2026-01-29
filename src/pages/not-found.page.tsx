import { Link } from '@tanstack/react-router'
import { Button } from '@/shared/components/ui'
import { ROUTES } from '@/shared/constants/routes'

export function NotFoundPage() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-4">
      <h1 className="mb-2 text-9xl font-bold text-muted-foreground/20">404</h1>
      <h2 className="mb-4 text-2xl font-bold">Page Not Found</h2>
      <p className="mb-8 text-muted-foreground">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button asChild>
        <Link to={ROUTES.HOME}>Go Home</Link>
      </Button>
    </div>
  )
}
