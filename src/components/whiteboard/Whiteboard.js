import React, { useEffect, useRef } from "react";
import * as fabric from "fabric";
import { motion } from "framer-motion";

const Whiteboard = ({ highlightedSentence, imageUrls, videoUrl }) => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null); // Reference for the Fabric.js canvas object
  //az storage blob upload-batch --account-name platostaticstorage --destination '$web' --source ./build --overwrite

  useEffect(() => {
    // Initialize Fabric.js canvas
    fabricCanvasRef.current = new fabric.Canvas(canvasRef.current, {
      backgroundColor: "#f4f6f9",
      rx: 16,
      ry: 16
    });
    const CANVAS_W = 520;
    fabricCanvasRef.current.setWidth(CANVAS_W);
    fabricCanvasRef.current.setHeight(400); // initial height, grows below if needed

    if(highlightedSentence){
      const PAD = 32;
      const textbox = new fabric.Textbox(highlightedSentence, {
        left: PAD,
        right: PAD,
        top: PAD,
        width: CANVAS_W - PAD * 3,
        fontSize: 20,
        fill: "#1a1a2e",
        fontFamily: "Inter, system-ui, sans-serif",
        fontWeight: "500",
        textAlign: "left",
        lineHeight: 1.65,
      });

      fabricCanvasRef.current.add(textbox);

      // Render first so Fabric calculates the wrapped text height
      fabricCanvasRef.current.renderAll();

      // Expand canvas height to fit all text
      const neededHeight = Math.ceil(textbox.top + textbox.height + PAD);
      if (neededHeight > 400) {
        fabricCanvasRef.current.setHeight(neededHeight);
        fabricCanvasRef.current.renderAll();
      }

      fabricCanvasRef.current.textObject = textbox;
    }

    if (imageUrls) {
      // Add image object
      fabric.FabricImage.fromURL(imageUrls[0], (img) => {
        img.set({
          left: 100,
          top: 150,
          scaleX: 0.5, // Scale the image
          scaleY: 0.3,
        });
  
        fabricCanvasRef.current.add(img);
      },  { crossOrigin: "anonymous" });
      // Add image object
      fabric.FabricImage.fromURL(imageUrls[1], (img) => {
        img.set({
          left: 100,
          top: 150,
          scaleX: 0.5, // Scale the image
          scaleY: 0.3,
        });
  
        fabricCanvasRef.current.add(img);
      }, { crossOrigin: "anonymous" });
    }
  
    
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
    <div style={{
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
      background: "rgba(255,255,255,0.04)",
      backdropFilter: "blur(8px)",
      border: "1px solid rgba(255,255,255,0.1)",
      display: "inline-block",
      width: "520px",
      flexShrink: 0,
      lineHeight: 0,
      verticalAlign: "top",
      height: "400px"
    }}>
      <motion.div
        key={highlightedSentence}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <canvas ref={canvasRef} style={{ display: "block", borderRadius: "16px" }} />
      </motion.div>
    </div>
  );
};

export default Whiteboard;
