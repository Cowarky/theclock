const SmallArm = ({ rotation }) => {
  return (
    <>
      <div
        className="absolute h-1/2 "
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <div className="absolute border border-teal-100 h-1/2"></div>
      </div>
    </>
  );
};

export default SmallArm;
