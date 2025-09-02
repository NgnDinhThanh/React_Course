import React from "react";

class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "BMW",
      model: "2002",
      color: "black",
    };
  }
  render() {
    return (
      <div>
        <h1>My {this.state.brand}</h1>
        <p>
          It is {this.state.color}
          {this.state.model}
        </p>
      </div>
    );
  }
}
export default Car;
