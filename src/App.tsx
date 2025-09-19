import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./container/navbar";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Footer from "./container/navbar/footer";
import BookDetails from "./pages/about/BookDetails";
import Login from "./pages/login";
import Signup from "./pages/signup";


const navItems = [
  {
    title: "Home",
    path: "/",
  },

  {
    title: "About",
    path: "/about",
  },

  {
    title: "Contact",
    path: "/contact",
  },
];

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar items={navItems} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book/works/:id" element={<BookDetails />}/>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          

          
        </Routes>
      </BrowserRouter>

      <Footer />
    </div>
  );
}

export default App;
