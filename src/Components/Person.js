function Person() {
  const callName = (name) => {
    alert(`Hello ${name}`);
  };

  return <button onClick={() => callName("David")}>Call me</button>;
}

export default Person;
