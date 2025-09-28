export default function Letters(props) {
  const letterElements = props.guessedCorrect.map((letter, index) => (
    <p key={index}>{letter.toUpperCase()}</p>
  ));
  const correctWord = props.word.toUpperCase().split("");
  const correctletterElements =
    props.finished.value && !props.finished.win
      ? correctWord.map((l, index) => (
          <p
            key={index}
            style={
              props.guessedCorrect.includes(l)
                ? { color: "#f9f4da" }
                : { color: "#EC5D49" }
            }
          >
            {l}
          </p>
        ))
      : letterElements;
  return <div className="letters-container">{correctletterElements}</div>;
}
