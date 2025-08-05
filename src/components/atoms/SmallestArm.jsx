const SmallestArm = ({ rotation }) => {
  console.log(rotation);
  return (
    <>
      <div
        className={`absolute h-1/3`}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div className="absolute border border-stone-600 h-1/2 "></div>
      </div>
    </>
  );
};

export default SmallestArm;
