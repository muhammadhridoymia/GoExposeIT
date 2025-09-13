import React from "react";
import "../Style/video.css";
import video from "../photos/video(2).mp4"

export default function VideoBackground() {
  return (
    <div className="video-container">
      <video autoPlay muted loop playsInline className="background-video">
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="content">
        <h1>GoExposeIT</h1>
        <p>Transforming your vision into reality</p>
      </div>
    </div>
  );
}
