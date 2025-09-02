import React from "react";
import ReactDOM from "react-dom/client";
import Person from "./Components/Person";
import Players from "./Components/Players";
import Garage from "./Components/CarList";
import ListExample from "./Components/List";
import KeyedExample from "./Components/Key";
import MyForm from "./Components/Form";
import LoadingPage from "./Components/LoadingPage";
import UserList from "./Components/UserListLoadingPage";
import ErrorThrower from "./Components/ErrorThrower";

function Persons(props) {
  return (
    <h1>
      My name is {props.name}, and my age is {props.age}
    </h1>
  );
}

function Name() {
  const myobj = { name: "ThanhND", age: 23 };
  return (
    <>
      <h1>I lived in Viet Nam</h1>
      <Persons name={myobj.name} age={myobj.age} />
    </>
  );
}
const cars = ["Toyota", "Honda", "Ford"];
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ErrorThrower />);
