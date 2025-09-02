import { useState } from "react";

const LoadingPage = () => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <button onClick={handleClick}>{loading ? "Loading..." : "Click Me"}</button>
  );
};

export default LoadingPage;
