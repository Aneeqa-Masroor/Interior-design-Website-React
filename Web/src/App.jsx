
import Footer from "./Component/Footer"
import Navbar from "./Component/Navbar"
import { Routes , Route } from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import GalleryRouter from "./Pages/Gallery"
import SearchResults from "./Component/SearchResults"
import Services from "./Pages/Services"
import Contact from "./Pages/Contact"
import BookNow from "./Pages/BookNow"



function App() {
  

  return (
    <>
    
   
    < Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/gallery/*" element={<GalleryRouter />} />
      <Route path="/search" element={<SearchResults />} />
      <Route path="/services" element={<Services /> } />
      <Route path="/contact" element={<Contact /> } />
      <Route path="/book-now" element={<BookNow /> } />


    </Routes>
    <Footer />

   
    </>
  )
}

export default App
