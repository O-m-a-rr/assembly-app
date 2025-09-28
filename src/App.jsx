import "./index.css";
import Top from "./components/Top";
import Eliminations from "./components/Eliminations";
import Letters from "./components/Letters";
import Board from "./components/Board";
import { languages } from "./language.js";
import React from "react";
import { getFarewellText, getWord } from "./utils.js";
import Confetti from "react-confetti";

export default function App() {
  const [word, setWord] = React.useState(() => getWord());
  const [guessedLetters, setGuessedLetters] = React.useState(
    Array(word.length).fill(" ")
  );
  const [finished, setFinished] = React.useState({ value: false, win: null });
  const [langs, setLangs] = React.useState(
    languages.map((lang) => ({ ...lang, eliminated: false }))
  );
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const [letters, setLetters] = React.useState(
    alphabet.map((char) => ({
      value: char,
      clicked: false,
    }))
  );

  function newGame() {
    setWord(getWord());
    setLetters((letters) =>
      letters.map((char) => ({ ...char, clicked: false }))
    );
    // setGuessedLetters(Array(word.length).fill(" "));
    setFinished({ value: false, win: null });
    setLangs((languages) =>
      languages.map((lang) => ({ ...lang, eliminated: false }))
    );
  }

  React.useEffect(() => {
    setGuessedLetters(Array(word.length).fill(" "));
  }, [word]);

  React.useEffect(() => {
    guessedLetters.join("") === word.toUpperCase() &&
      setFinished({ value: true, win: true });
  }, [guessedLetters]);

  React.useEffect(() => {
    langs.every((lang) => lang.eliminated) &&
      setFinished({ value: true, win: false });
  }, [langs]);

  return (
    <>
      {finished.value && finished.win && (
        <Confetti recycle={false} numberOfPieces={1000} />
      )}
      <Top
        finished={finished}
        languages={langs}
        farewellMessage={getFarewellText}
      />
      <main>
        <Eliminations array={langs} />
        <Letters
          guessedCorrect={guessedLetters}
          word={word}
          finished={finished}
        />
        <Board
          setGuessed={setGuessedLetters}
          guessed={guessedLetters}
          word={word}
          alphabet={letters}
          updateAlphabet={setLetters}
          finished={finished}
          setFinished={setFinished}
          setLanguages={setLangs}
          languages={langs}
        />
        {finished.value && (
          <button onClick={newGame} id="new-game">
            New Game
          </button>
        )}
      </main>
    </>
  );
}
