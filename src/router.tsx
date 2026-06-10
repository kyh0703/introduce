import {
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'

import { RootLayout } from '@/components/portfolio/root-layout'
import { CareerDescriptionRoute } from '@/pages/career-description-route'
import { HomePage } from '@/pages/home-page'
import { ProjectDetailPage } from '@/pages/project-detail-page'

const rootRoute = createRootRoute({
  component: RootLayout,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects/$projectSlug',
  component: ProjectDetailPage,
})

const careerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/career',
  component: CareerDescriptionRoute,
})

const routeTree = rootRoute.addChildren([indexRoute, projectRoute, careerRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
