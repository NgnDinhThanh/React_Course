const ListExample = () => {
  const fruits = ["Apple", "Banana", "Orange"];

  return (
    <ul>
      {fruits.map((fruit, index) => {
        return <li key={index}>{fruit}</li>;
      })}
    </ul>
  );
};

export default ListExample;
