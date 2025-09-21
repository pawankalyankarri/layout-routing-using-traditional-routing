import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NotFound from './components/NotFound.tsx'
import Home from './components/header/Home.tsx'
import AboutUs from './components/header/AboutUs.tsx'
import ProfilePage from './components/sidebar/ProfilePage.tsx'
import Options from './components/sidebar/Options.tsx'
import Main from './components/Main.tsx'

const router = createBrowserRouter([
  {
    path : '/',
    element : <App/>,
    errorElement : <NotFound/>,
    children : [
      {
        path : 'home',
        element : <Home/>
      },
      {
        path : 'aboutus',
        element : <AboutUs/>
      },
      {
        path : 'profile',
        element : <ProfilePage/>
      },
      {
        path : 'options',
        element : <Options/>
      },
      {
        index : true,
        element : <Main/>
      }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
