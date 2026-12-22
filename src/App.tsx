
import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import CollectionPage from "./pages/CollectionPage"
import Header from "./components/Header"
import Footer from "./components/Footer"

const App = () => {

  return (
    <div className=''>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App