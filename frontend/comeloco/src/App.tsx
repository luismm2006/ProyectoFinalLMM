import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import { AuthProvider } from './context/AuthContext'
import Home from './components/home/Home'
import Layout from './components/layout/Layout'

function App() {

  return (
    <>
      <AuthProvider>
        <BrowserRouter>
            <Routes>
              <Route path='/login' element={<Login/>}></Route>
              <Route path='/register' element={<Register/>}></Route>
               <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                {/* aquí irán carta, ofertas, carrito, perfil, etc */}
              </Route>
            </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
