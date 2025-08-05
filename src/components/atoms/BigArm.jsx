import { useEffect } from "react";

const BigArm = ({ rotation }) => {
  useEffect(() => {}, [rotation]);

  return (
    <div
      className={`absolute m-auto h-4/5 w-2 `}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <div className="absolute border border-white h-1/2 my-auto"></div>
    </div>
  );
};

export default BigArm;
