export default function Joke({setup, punchline}) {
  return (
    <div className="container-jokes">
      <h2 className="setup">{setup}</h2>
      <p className="punchline">{punchline}</p>
      <hr/>
    </div>
  );
}

  