import Card from "./components/Card"
import Footer from "./components/Footer"
import TokyoImg from "./images/Tokyo.jpg"
import SeoulImg from "./images/Seoul.jpg"
import SanFranciscoImg from "./images/San-Francisco.jpg"

export default function App() {
  return (
    <>
      <Footer />
      <main>
        <Card
          image={TokyoImg}
          location="Tokyo"
          country="Japan"
          description="Here's somethings you want to say..."
        />
        <Card
          image={SeoulImg}
          location="Seoul"
          country="South Korea"
          description="Here's somethings you want to say..."
        />
        <Card
          image={SanFranciscoImg}
          location="San Francisco"
          country="United States"
          description="Here's somethings you want to say..."
        />
      </main>
    </>
  )
}