import React, { useState } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

const TalkingAvatar = ({ text, onSpeakSentence, updateCurrentLine, isStart=false, isEnd=false, module }) => {
  const [speaking, setSpeaking] = useState(false);
  const [next, setNext] = useState(false);

  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition();

  const handleSpeak = (module="avatar") => {
    if (!speaking) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => {
        setSpeaking(false);
        if(module==="avatar")
          updateCurrentLine();
        if(module==="video" || module==="image"){
          setNext(true);
        }
      }
      utterance.onboundary = (event) => {
        const sentences = text.split(". ");
        const sentenceIndex = Math.floor(
          event.charIndex / (text.length / sentences.length)
        );
        onSpeakSentence(sentences[sentenceIndex]);
      };
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  React.useEffect(()=>{
    if(isStart){
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
    if(isStart || isEnd){
      return;
    }
    
    if(text){
      handleSpeak(module);
    }
    
  },[text, isStart, isEnd])

  const handleSpeakStart = () => {
    handleSpeak();
  };

  const handleStopSpeaking = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const handlePreviousSlide = () => {
    handleStopSpeaking();
    updateCurrentLine(false, true);
  };

  const continueLesson = () => {
    setNext(false);
    updateCurrentLine();
  };

  const handleResetLesson = () => {
    setNext(false);
    handleStopSpeaking();
    updateCurrentLine(true, false);
  };

  const startListening = () => {
    resetTranscript();
    handleStopSpeaking();
    SpeechRecognition.startListening({ continuous: true });
  };

  const stopListening = () => {
    console.log("#1",transcript);
    SpeechRecognition.stopListening();
    resetTranscript();
  };

  if (!browserSupportsSpeechRecognition) {
    return <p>Your browser does not support speech recognition.</p>;
  }

  return (
    <div style={{ textAlign: "center", margin: "20px"}}>
      <img
        src="./avatar.jpg"
        alt="Avatar"
        style={{ borderRadius: "50%" , width:"70px", height:"70px"}}
      />
      <div>
        <button onClick={handleSpeakStart} disabled={speaking || isEnd || next}>
          Play
        </button>
        <button onClick={handlePreviousSlide} disabled={speaking || isEnd || next}>
          Previous
        </button>
        <button onClick={handleStopSpeaking} disabled={!speaking}>
          Pause
        </button>
        {next && (<button onClick={continueLesson} disabled={!next}>
          Continue
        </button>)}
        <button onClick={handleResetLesson}>
          Start over
        </button>
      </div>
      <div>
        <button onClick={startListening} disabled={listening}>
          Start Listening
        </button>
        <button onClick={stopListening} disabled={!listening}>
          Stop Listening
        </button>
      </div>
    </div>
  );
};

export default TalkingAvatar;
