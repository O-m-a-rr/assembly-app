import clsx from "clsx";

export default function Notice(props) {
  const won = props.finished.value && props.finished.win;
  const lost = props.finished.value && !props.finished.win;
  const eliminatedLangs = props.languages
    .filter((lang) => lang.eliminated)
    .map((lang) => lang.name);
  const farewell = props.farewellMessage(
    eliminatedLangs[eliminatedLangs.length - 1]
  );
  const gameMessage = won
    ? "You Win!"
    : lost
    ? "You Lose!"
    : eliminatedLangs.length > 0
    ? farewell
    : "";
  const gameMessage2 = won
    ? "Well done! 🎉"
    : lost
    ? "You lose! Better start learning Assembly 😭"
    : "";

  const styles = won
    ? { backgroundColor: "green" }
    : lost
    ? { backgroundColor: "red" }
    : eliminatedLangs.length < 1
    ? { backgroundColor: "#282726" }
    : { backgroundColor: "#7A5EA7" };
  return (
    <section style={styles} id="notice">
      <h4>{gameMessage}</h4>
      <h5>{gameMessage2}</h5>
    </section>
  );
}
