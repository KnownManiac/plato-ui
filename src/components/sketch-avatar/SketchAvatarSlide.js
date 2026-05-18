import React from "react";
import Whiteboard from "../whiteboard/Whiteboard";

export default function SketchAvatarSlide({ line }) {
  return <Whiteboard content={line.url} sketchUrl={line.sketchUrl} />;
}
