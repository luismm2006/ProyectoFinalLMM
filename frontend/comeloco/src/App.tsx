import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/Home/HomePage'
import Menu from './pages/Menu/Menu'

function App() {

  return (
    <>
      <BrowserRouter>
        <AuthProvider>
            <Routes>
              <Route path='/login' element={<Login/>}></Route>
              <Route path='/register' element={<Register/>}></Route>
               <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/home" element={<HomePage />} />
                {/* aquí irán carta, ofertas, carrito, perfil, etc */}
                <Route path="/menu" element={<Menu />} />
                
              
              </Route>
            </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
