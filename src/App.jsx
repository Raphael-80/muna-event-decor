import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import ErrorPage from './pages/ErrorPage'
import HomePage from './pages/HomePage'
import PageLoading from './components/common/PageLoading'

const page = (load) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    HydrateFallback: PageLoading,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', lazy: page(() => import('./pages/AboutPage')) },
          { path: 'services', lazy: page(() => import('./pages/ServicesPage')) },
          { path: 'portfolio', lazy: page(() => import('./pages/PortfolioPage')) },
          { path: 'portfolio/:slug', lazy: page(() => import('./pages/ProjectPage')) },
          { path: 'contact', lazy: page(() => import('./pages/ContactPage')) },
          { path: 'book', lazy: page(() => import('./pages/BookingPage')) },
          { path: '*', lazy: page(() => import('./pages/NotFoundPage')) },
        ],
      },
    ],
  },
])

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  )
}
