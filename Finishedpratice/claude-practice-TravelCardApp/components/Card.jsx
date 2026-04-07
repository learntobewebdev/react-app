export default function Card({image, location, country, description}) {
  return (
    <div className="card">
      <img src={image} className="country-img" alt="a locattion image" />
      <h2>{location}, {country}</h2>
      <p>{description}</p>
    </div>
  )
}