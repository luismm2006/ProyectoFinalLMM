import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage/HomePage'
import Menu from './pages/Menu/Menu'
import PublicRoute from './routes/PublicRoute'
import PrivateRoute from './routes/PrivateRoute'
import CartPage from './pages/Cart/Cart'
import History from './pages/History/History'
import MenuOffer from './pages/MenuOffer/MenuOffer'
import MenuCategory from './pages/MenuCategory/MenuCategory'
import Profile from './pages/Profile/Profile'
import AdminRoute from './routes/AdminRoute'
import CRUDFood from './pages/ActionsAdmin/CRUDFoodAdmin/CRUDFood'
import CRUDOffer from './pages/ActionsAdmin/CRUDOfferAdmin/CRUDOffer'
import CRUDCategory from './pages/ActionsAdmin/CRUDCategoryAdmin/CRUDCategory'
import Customize from './pages/Menu/Components/Customize/Customize'


function App() {

  return (
    <>
      <BrowserRouter>
        <AuthProvider>
            <Routes>
              <Route path='/login' element={<PublicRoute><Login/></PublicRoute>}></Route>
              <Route path='/register' element={<PublicRoute><Register/></PublicRoute>}></Route>

              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/menu" element={<Menu />} />
                <Route path='/offer' element={<MenuOffer />} />
                <Route path='/menucategory' element={<MenuCategory />} />

                <Route path="/customize/:id" element={<PrivateRoute><Customize /></PrivateRoute>}></Route>
                <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />
                <Route path='/history' element={<PrivateRoute><History/></PrivateRoute>}/>
                <Route path='/profile' element={<PrivateRoute><Profile/></PrivateRoute>}></Route>


                <Route path='/CRUDFood/:action' element={<AdminRoute><CRUDFood/></AdminRoute>}></Route>
                <Route path='/CRUDFood/:action/:id' element={<AdminRoute><CRUDFood/></AdminRoute>}></Route>
                <Route path='/CRUDOffer/:action' element={<AdminRoute><CRUDOffer/></AdminRoute>}></Route>
                <Route path='/CRUDOffer/:action/:id' element={<AdminRoute><CRUDOffer/></AdminRoute>}></Route>
                <Route path='/CRUDCategory/:action' element={<AdminRoute><CRUDCategory/></AdminRoute>}></Route>
                <Route path='/CRUDCategory/:action/:id' element={<AdminRoute><CRUDCategory/></AdminRoute>}></Route>
                
                <Route path='*' element={<HomePage />} />
              </Route>
            </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
