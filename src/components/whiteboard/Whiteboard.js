import React, { useEffect, useRef } from "react";
import * as fabric from "fabric";
import { motion } from "framer-motion";

const Whiteboard = ({ highlightedSentence }) => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null); // Reference for the Fabric.js canvas object

  useEffect(() => {
    // Initialize Fabric.js canvas
    fabricCanvasRef.current = new fabric.Canvas(canvasRef.current, {
      backgroundColor: "#d9dedb"
    });
    fabricCanvasRef.current.setHeight(500);
    fabricCanvasRef.current.setWidth(800);


    // Add text object
    const textbox = new fabric.Textbox(highlightedSentence, {
      left: 50,
      top: 50,
      width: 700, // Set the width for text wrapping
      fontSize: 24,
      fill: "black",
    });

    // const text = new fabric.Text(highlightedSentence, {
    //   left: 100,
    //   top: 50,
    //   fontSize: 24,
    //   fill: "black",
    // });
    fabricCanvasRef.current.add(textbox);

    // Save the text object reference for updates
    fabricCanvasRef.current.textObject = textbox;
    fabricCanvasRef.current.renderAll();

    // Cleanup function to dispose of Fabric.js canvas
    return () => {
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
        fabricCanvasRef.current = null;
      }
    };
  }, [highlightedSentence]);

  // useEffect(() => {
  //   if (fabricCanvasRef.current && fabricCanvasRef.current.textObject) {
  //     // Update the text on the canvas dynamically
  //     fabricCanvasRef.current.textObject.text = highlightedSentence;
  //     fabricCanvasRef.current.renderAll();
  //   }
  // }, [highlightedSentence]);

  return (
    <div>
      <motion.div
      key={highlightedSentence} // Ensure animation triggers on sentence change
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      >
        <canvas ref={canvasRef} style={{ border: "1px solid black" }} />
      </motion.div>
    </div>
  );
};

export default Whiteboard;
