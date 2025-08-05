import BigArm from "../atoms/BigArm";
import SmallArm from "../atoms/SmallArm";
import SmallestArm from "../atoms/SmallestArm";
import { getRotationDegrees } from "../../utils/utils";
import { useEffect } from "react";
import { useState } from "react";

// Circler form of the clock
const Clock = () => {
  const [degree, setDegree] = useState({
    hourRotation: new Date().getHours(),
    minuteRotation: new Date().getMinutes(),
    secondRotation: new Date().getSeconds(),
  });

  useEffect(() => {
    setInterval(() => {
      setDegree(getRotationDegrees());
    });
  }, []);

  return (
    <div className="h-dvh w-1/2 mx-auto relative flex justify-center align-middle">
      <div className="absolute p-2 bg-gray-950 rounded-full border-10  border-stone-800 w-4/5 h-11/12 flex items-center justify-center">
        <BigArm rotation={degree.secondRotation} />
        <SmallestArm rotation={degree.hourRotation} />
      </div>
    </div>
  );
};

export default Clock;
