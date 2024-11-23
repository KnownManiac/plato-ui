import React from "react";
import ReactPlayer from "react-player";

const LessonMedia = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Watch This Video</h2>
      <ReactPlayer 
        url="https://www.youtube.com/watch?v=eCeHJGVmLDs" 
        controls 
        width="80%" 
      />
      <h2>Visual Proof</h2>
      <img 
        src="https://via.placeholder.com/600" 
        alt="Pythagoras Proof" 
        style={{ margin: "20px auto", display: "block" }}
      />
    </div>
  );
};

export default LessonMedia;