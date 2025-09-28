import clsx from "clsx";

export default function Board(props) {
  function getButtonClass(letter, word) {
    return clsx("board-btn", {
      "btn-correct":
        letter.clicked && word.toUpperCase().includes(letter.value),
      "btn-wrong": letter.clicked && !word.toUpperCase().includes(letter.value),
    });
  }

  function handleClick(letter) {
    props.updateAlphabet((letters) =>
      letters.map((char) =>
        char === letter ? { ...char, clicked: true } : char
      )
    );
    props.setGuessed((prev) =>
      prev.map((ch, i) => {
        if (props.word[i].toUpperCase() === letter.value) {
          return props.word[i].toUpperCase();
        } else {
          return ch;
        }
      })
    );
    if (!props.word.toUpperCase().includes(letter.value)) {
      props.setLanguages((languages) => {
        const index = languages.findIndex((lang) => !lang.eliminated);
        if (index === -1) return languages; // no languages left
        const updated = [...languages];
        updated[index] = { ...updated[index], eliminated: true };
        return updated;
      });
    }
  }

  // check if letter is in the word
  const buttonsElements = props.alphabet.map((letter) => (
    <button
      className={getButtonClass(letter, props.word)}
      key={letter.value}
      onClick={() => handleClick(letter)}
      disabled={props.finished.value || letter.clicked}
    >
      {letter.value}
    </button>
  ));

  return <div id="board">{buttonsElements}</div>;
}
