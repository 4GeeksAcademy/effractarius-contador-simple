import React from "react";
import Timer from "./Timer.jsx";
import BlackBox from "./BlackBox.jsx";

const Home = () => {
  return (
    <div className="text-center">
      <BlackBox
        
        content={<Timer />}
      />
    </div>
  );
};

export default Home;