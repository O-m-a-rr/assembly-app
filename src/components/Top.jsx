import Header from "./Header";
import Notice from "./Notice";

export default function Top(props) {
  return (
    <top>
      <Header />
      <Notice
        farewellMessage={props.farewellMessage}
        finished={props.finished}
        languages={props.languages}
      />
    </top>
  );
}
