import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "./Components/Navbar";
import Hero from "./components/Hero";
import Footer from "./Components/Footer";
import Card from './Components/Card';
import CodeSection from './Components/CodeSection';
import NewsSection from './Components/NewsSection';
import Community from './Components/Community';
import FinalCTA from './Components/FinalCTA';
import './App.css'


function App() {
 

  return (
    <>
      <Navbar />
      <Hero />
      <Card />
      <CodeSection />
      <NewsSection />
      <Community />
      <FinalCTA />
      <Footer />
    </>
  )
}

export default App
