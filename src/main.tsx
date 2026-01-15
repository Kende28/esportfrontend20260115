import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter} from 'react-router'
import { RouterProvider } from 'react-router'
import { Main } from './pages/Main.tsx'
import { Create } from './pages/Create.tsx'
import { Read } from './pages/Read.tsx'
import { ReadOne } from './pages/ReadOne.tsx'
import { Update } from './pages/Update.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: Main,
    children: [
      {
        path: "/felvetel",
        Component: Create
      },
      {
        path: "/versenyek",
        Component: Read
      },
      {
        path: "/verseny/:id",
        Component: ReadOne
      },
      {
        path: "/modositas/:id",
        Component: Update
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
