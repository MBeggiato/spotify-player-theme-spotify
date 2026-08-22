import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { EditorPage } from '@/pages/EditorPage'
import { LandingPage } from '@/pages/LandingPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { index: true, element: <LandingPage /> },
        { path: 'editor', element: <EditorPage /> },
      ],
    },
  ],
  { basename },
)

export function App() {
  return <RouterProvider router={router} />
}
