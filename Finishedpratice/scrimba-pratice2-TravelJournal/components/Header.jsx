import LogoImg from "../images/logo.png"

export default function Header() {
  return (
    <header>
      <img src={LogoImg} alt="logo" />
      <h1>my travel journal</h1>
    </header>
  )
}