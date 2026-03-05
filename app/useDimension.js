const { useEffect, useState } = require("react");

const useDimension = () => {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  const updateDimension = () => {
    const { innerwidth, innerHeight } = window;
    setDimension({ width: innerwidth, height: innerHeight });
  };
  useEffect(() => {
    updateDimension();
    window.addEventListener("resize", updateDimension);
    return () => window.removeEventListener("resize", updateDimension);
  }, []);
  return dimension;
};

export default useDimension;
