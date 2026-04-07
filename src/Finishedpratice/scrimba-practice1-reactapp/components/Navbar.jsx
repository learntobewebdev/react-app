import reactLogo from "../images/logo.png"

export default function Navbar() {
  return (
    <header>
      <nav >
        <img src={reactLogo} alt="Logo image" />
        <span>ReactFacts</span>
      </nav>
    </header>
  );
}
