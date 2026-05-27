import { Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Home from "./pages/Home.jsx";
import Info from "./pages/Info.jsx";
import Downloads from "./pages/Downloads.jsx";
import Support from "./pages/Support.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Hoppa till innehåll</a>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<Info />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/support" element={<Support />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <BackToTop />
    </>
  );
}

export default App;
