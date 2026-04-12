import logoImg from "/images/logo.png"

export default function Header() {
  return (
      <header>
        <img src={logoImg} alt="logo" />
        <span>My travel Journal</span>
      </header>
  )
}