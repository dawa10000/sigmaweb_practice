import Card from "./components/Card.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";


export default function App() {
  return (
    <div>
      <Navbar />
      <div className="cards">
        <Card title="card 1" description="this is card1" />
        <Card title="card 2" description="this is card2" />
        <Card title="card 3" description="this is card3" />
        <Card title="card 1" description="this is card3" />

      </div>
      <Footer />
    </div>
  )
}
