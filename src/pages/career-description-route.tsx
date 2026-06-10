import { lazy, Suspense } from 'react'

const CareerDescriptionPage = lazy(() =>
  import('@/pages/career-description-page').then((module) => ({
    default: module.CareerDescriptionPage,
  })),
)

export function CareerDescriptionRoute() {
  return (
    <Suspense
      fallback={
        <main className="bg-background min-h-screen pt-28">
          <section className="site-container py-20">Loading...</section>
        </main>
      }
    >
      <CareerDescriptionPage />
    </Suspense>
  )
}
