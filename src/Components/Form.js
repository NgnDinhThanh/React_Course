import { useState } from "react";

const MyForm = () => {
  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`The name you entered was: ${name}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Enter Your Name: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input type="submit" value="Submit" />
      </form>
      <h1>{name}</h1>
    </div>
  );
};

export default MyForm;
