import markerIcon from "/images/maker.png";

export default function Entry(props) {
  return (
    <>
      <main>
        <div className="image-container">
          <img
            src={props.entry.img.src}
            className="country-image"
            alt={props.entry.img.alt}
          />
        </div>
        <div className="main-info">
          <div className="info-header-container">
            <img src={markerIcon} className="marker" />
            <h3>{props.entry.country}</h3>
            <a
              href={props.entry.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google Maps
            </a>
          </div>
          <h1>{props.entry.title}</h1>
          <h2>{props.entry.dates}</h2>
          <p>{props.entry.text}</p>
        </div>
      </main>
      <hr />
    </>
  );
}

// export default function App() {
//   const jokeElement = jokeData.map(joke => (
//     <Joke key={joke.id} setup={joke.setup} punchline={joke.punchline}/>
//   ));

//   return (
//     <main>
//       {jokeElement}
//     </main>
//   )
// }
