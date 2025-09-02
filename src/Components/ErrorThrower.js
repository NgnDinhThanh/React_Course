const ErrorThrower = () => {
  const handleClick = () => {
    try {
      throw new Error("Something went wrong!");
    } catch (error) {
      alert("Caught error: " + error.message);
    }
  };
  return <button onClick={handleClick}>Trigger Error</button>;
};

export default ErrorThrower;
