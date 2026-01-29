import { ReactNode } from 'react'

interface RootLayoutProps {
  children: ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  return <div className="min-h-screen bg-background font-sans antialiased">{children}</div>
}
