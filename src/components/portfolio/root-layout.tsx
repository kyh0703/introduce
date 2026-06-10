import { Outlet } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'

import { SiteFooter } from '@/components/portfolio/site-footer'
import { SiteNav } from '@/components/portfolio/site-nav'

export function RootLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteNav />
      <Outlet />
      <SiteFooter />
    </MotionConfig>
  )
}
