import { createRouter, createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { RootLayout } from '@/layouts/root-layout'
import { MainLayout } from '@/layouts/main-layout'
import { HomePage } from '@/pages/home.page'
import { AboutPage } from '@/pages/about.page'
import { NotFoundPage } from '@/pages/not-found.page'

const rootRoute = createRootRoute({
  component: () => (
    <RootLayout>
      <Outlet />
    </RootLayout>
  ),
  notFoundComponent: NotFoundPage,
})

const mainLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'main-layout',
  component: () => (
    <MainLayout>
      <Outlet />
    </MainLayout>
  ),
})

const homeRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  path: '/',
  component: HomePage,
})

const aboutRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  path: '/about',
  component: AboutPage,
})

const routeTree = rootRoute.addChildren([mainLayoutRoute.addChildren([homeRoute, aboutRoute])])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
