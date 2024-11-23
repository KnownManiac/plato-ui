import React, { useState, useEffect } from "react";
import TalkingAvatar from "../avatar/TalkingAvatar";
import Whiteboard from "../whiteboard/Whiteboard";
import SearchBar from "../search/SearchBar";
import * as styles from "../../App.css";
import {SquareLoader} from 'react-spinners';

const Home = ({profile, logOut}) => {

  const [currentLine, setCurrentLine] = useState(0);
  const [currentDoubtLine, setCurrentDoubtLine] = useState(0);
  const [highlightedSentence, setHighlightedSentence] = useState("");
  const [query, setQuery] = useState("");
  const [screenplay, setScreenplay] = useState([{ text: "Search for a topic", module: "reset" }]);
  const [doubtScreenplay, setDoubtscreenplay] = useState([{ text: "Search for a topic", module: "reset" }]);
  const [screenplayLength, setScreenplayLength] = useState(0);
  const [error, setError] = useState(null); // State to store errors, if any
  const [loading, setLoading] = useState(false); // State to show a loading indicator
  const [doubtMode,setDoubtMode]=useState(false)

  const handleUserResponse = async (response) => {
    if (response.toLowerCase() === "yes") {
      setDoubtMode(false);
      //resetTranscript();
      updateCurrentLine(); // Resume normal screenplay
    } else if (response.toLowerCase() === "no") {
      //const newAnswer = await handleChatGPTCall(doubtQuery);
      //setDoubtScreenplay([{ text: newAnswer, module: "avatar" }]);
    }
  };

  useEffect(() => {
    const processImages = async (initialJson) => {
      try {
        // Clone the data to modify
        const updatedData = await Promise.all(
          initialJson.map(async (item) => {
            // If module is "image", call the API
            if (item.module === "image") {
              debugger;
              const imageUrls = await fetch('https://localhost:7169/Transcript/GetImage?imageQuery='+item.url); // Simulate API call for images
              var imageUrlsText = await imageUrls.text();
              var imageUrlsParsed = JSON.parse(imageUrlsText);
              debugger;
              return { ...item, url: imageUrlsParsed }; // Replace `url` with array of URLs
            }
            return item; // Keep non-image modules unchanged
          })
        );
        debugger;
        setScreenplay(updatedData); // Update state with processed data
      } catch (err) {
        console.error("Error processing images:", err);
      }
    };
    // Function to make the API call
    const fetchData = async (query) => {
      try {
        setLoading(true);
        // Make the API call
        const response = await fetch('https://localhost:7169/Transcript/GetTranscript?query='+query); // Replace with your API URL
        debugger;
        // Check if the response is OK (status 200–299)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        // Parse response as text, then convert it to JSON
        let textResponse = await response.text();
        textResponse   = textResponse.replace(/^```json\s|\s```$/g, '');
        const jsonResponse = JSON.parse(textResponse);
        var keys = jsonResponse.keys();
        debugger;
        // Update state with parsed JSON data
        // setScreenplay(jsonResponse);
        setScreenplayLength(jsonResponse.length-1);
        const convertImage = await processImages(jsonResponse);
      } catch (err) {
        // Handle errors
        setError(err.message);
      } finally {
        setLoading(false); // Hide loading indicator
      }
    };
    if(query)
      fetchData(query);
  }, [query]); // Empty dependency array to run only once on component mount

  const LoadingSpinner = () => (
    <div className="loading-overlay">
      <div className="spinner">Generating...</div>
    </div>
  );

  const handleSpeakSentence = (sentence) => {
    setHighlightedSentence(sentence);
    //setCurrentLine(currentLine++);
  };

  const handleSearch = (queryText) => {
    setQuery(queryText);
    //setCurrentLine(currentLine++);
  };

  const updateCurrentLine = (reset=false, previous=false) => {
    let newLine = currentLine + 1;
    if(reset){
      setCurrentLine(0);
      return;
    }
    if(previous)
      newLine = currentLine - 1;
    setCurrentLine(newLine);
  }

  const styles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0, 0, 0, 0.5)", // Dim background
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000, // Ensure it's on top of other content
      pointerEvents: "none", // Blocks interactions with underlying UI
    },
    text: {
      marginTop: "10px", // Space between loader and text
      color: "white", // White text color
      fontSize: "18px", // Adjust text size
      fontWeight: "bold", // Optional: Bold text
    },
    loaderContainer: {
      display: "flex",
      flexDirection: "column", // Stack loader and text vertically
      alignItems: "center", // Center items horizontally
    }
  };

  const renderModule = (line) => {
    
    switch (line.module) {
      case "reset":
        return <Whiteboard highlightedSentence={"Search a topic"}/>
      case "start":
        return <Whiteboard highlightedSentence={"Click Start to begin"} />;
      case "end":
        return <Whiteboard highlightedSentence={"Thank you for watching"} />;
      case "avatar":
        return <Whiteboard highlightedSentence={line.text} />;
      case "image":
        return ( 
          <div>
          <img src={line.url[0]} alt="Visual" style={{ width: "250px", height: "250px" }} />
          <br/>
          <img src={line.url[1]} alt="Visual" style={{ width: "250px", height: "250px" }} />
          </div>
          );
      case "video":
        return (
          <iframe
            width="500px"
            height="300px"
            src={line.url}
            title="Video"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        );
      default:
        return null;
    }
  };

  const renderDoubtModule = (line) => {
    if (doubtMode) {
      return (
        <div>
          <Whiteboard highlightedSentence={line.text} />
          <button onClick={() => handleUserResponse("yes")}>Yes</button>
          <button onClick={() => handleUserResponse("no")}>No</button>
        </div>
      );
    }
  };

  return (
    <div style={{width:"90%"}}>
        
          <div style={{position: "fixed", 
                    
                    display: "flex", 
                    width:"100%",
                    justifyContent: "center",
                    minHeight:"100px",
                    background:"#e4ebe5",
                    zIndex:"1000",
                    height:"26%"}}>
            <div>
                <h1 style={{textAlign: "center"}}>PLATO</h1>
                <TalkingAvatar
                        text={screenplay[currentLine].text}
                        onSpeakSentence={handleSpeakSentence}
                        updateCurrentLine={updateCurrentLine}
                        isStart={currentLine==0?true:false}
                        isEnd={screenplay && currentLine==screenplayLength?true:false}
                        module={screenplay[currentLine].module}
                    />
            </div>
           
            <div style={{position: "fixed", 
                    top: 0, 
                    right: 0, }}>
                {(
                    profile && <div>
                        <img src={profile.picture} alt="user image" style={{height:"60px",width:"60px"}}/>
                        {/* <h3>User Logged in</h3>
                        <p>Name: {profile.name}</p>
                        <p>Email Address: {profile.email}</p>
                        <br />
                        <br /> */}
                        <br />
                        <button onClick={logOut}>Log out</button>
                    </div>
                )}
               
            </div>
        </div>
      <div className="container">
            <div style={{textAlign:"center",paddingBottom:"30px"}}>
            <SearchBar placeholder="Search here..." onSearch={handleSearch} />
            <i>{query}</i>
            </div>
            <div>
              {loading && 
              (<div style={styles.overlay}>
                <div style={styles.loaderContainer}>
                  <SquareLoader color="#d9dedb" size={50} />
                  <div style={styles.text}>GENERATING</div>
                </div>
              </div>
              )}
              {screenplay && renderModule(screenplay[currentLine])}
              {doubtMode&&doubtScreenplay && renderDoubtModule(doubtScreenplay[currentDoubtLine])}
            </div>
        </div>
    </div>
  );
};

export default Home;