
import { Outlet } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Sidebar from './components/Sidebar'

function App() {

  return (
  <div className='min-h-screen w-full grid grid-rows-[auto_auto_1fr_auto] sm:grid-rows-[10%_1fr_5%] sm:grid-cols-[20%_80%] '>
    <div className='sm:col-span-2 bg-amber-600'><Header/></div>
    <div className='sm:col-span-1 bg-green-600' ><Sidebar/></div>
    
    <div className='sm:col-span-1 flex items-center justify-center flex-col bg-red-600'><Outlet/></div>
    <div className='sm:col-span-2 bg-orange-500'><Footer/></div>
  </div>
  )
}

export default App
