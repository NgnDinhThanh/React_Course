function FirstPlayer() {
  return <h1>First Player</h1>;
}

function SecondPlayer() {
  return <h1>Second Player</h1>;
}

function Players(props) {
  const isPlayer = props.isPlayer;
  if (isPlayer) {
    return <FirstPlayer />;
  } else {
    return <SecondPlayer />;
  }
}

export default Players;
