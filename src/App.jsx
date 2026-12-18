import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'
import Contact from './Pages/Contact'
import BooksPage from './Pages/BooksPage'
function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/books' element={<BooksPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
