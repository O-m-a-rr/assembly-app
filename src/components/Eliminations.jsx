import clsx from "clsx";

export default function Eliminations(props) {
  const eliminationElements = props.array.map((lang) => (
    <p
      style={
        lang.eliminated
          ? { color: "#F9F4DA" }
          : {
              backgroundColor: lang.backgroundColor,
              color: lang.color,
            }
      }
      className={clsx({
        wrong: lang.eliminated,
      })}
      key={lang.name}
    >
      {lang.name}
    </p>
  ));

  return <div className="eliminations">{eliminationElements}</div>;
}
