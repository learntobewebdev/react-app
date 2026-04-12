import Entry from "./components/Entry"
import Header from "./components/Header"

import data from "./data"


export default function App() {
  const entryData = data.map(entry => (
    <Entry 
      key={entry.id + "-" + entry.country} entry={entry}
    />
  )) 

  return (
    <>
      <Header />
      {entryData}
    </>
  )
}








