import Navbar from "./components/Navbar"
import Main from "./components/Main"

export default function App() { // 記得加 export default
  return (
    <div className="fullpage">
      <Navbar />
      <Main />
    </div>
  )
}