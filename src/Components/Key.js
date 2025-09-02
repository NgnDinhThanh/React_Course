const KeyedExample = () => {
  const student = [
    { id: 1, name: "John", age: 20 },
    { id: 2, name: "Jane", age: 22 },
    { id: 3, name: "Doe", age: 21 },
  ];
  return (
    <ul>
      {student.map(
        (std) =>
          std.age % 2 == 0 && (
            <li key={std.id}>
              {std.name} is {std.age} years old.
            </li>
          )
      )}
    </ul>
  );
};

export default KeyedExample;
