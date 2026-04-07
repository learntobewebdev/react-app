import LogoImg from "../images/Travel-logo.png"

export default function Footer() {
  return (
    <footer>
      <img src={LogoImg} className="logoImg" alt="logo image" />
      <h1>Places that I want to travel in my LIFE.</h1>
    </footer>
  )
}