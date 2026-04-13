import React, { useState, useEffect } from 'react';
import { GoogleLogin, googleLogout, useGoogleLogin } from '@react-oauth/google';
import Home from '../home/Home';
import axios from 'axios';
import Rocket from '../rocket/rocket';
import * as styles from "../../App.css";
import { TalkingHead } from "../../modules/talkinghead";
import "./login-page.css";
import { jwtDecode } from 'jwt-decode';

const LoginPage = () => {
    const [successfulLogin, setSuccessfulLogin] = useState(false);
    const [avatarLoadingProgress, setAvatarLoadingProgress] = useState(0);
    const [avatarLoading, setAvatarLoading] = useState(false);
    const [profile, setProfile] = useState(null);

    const handleLoginSuccess = (response) => {
        console.log("Google Response:", response);
        if (response.credential) {
            localStorage.setItem("google_token", response.credential);
            setSuccessfulLogin(true);
            // Decode the ID Token to get user details
            const decodedUser = jwtDecode(response.credential);
            console.log("Decoded User:", decodedUser);

            setProfile({
                name: decodedUser.name,
                email: decodedUser.email,
                picture: decodedUser.picture
            });
        }
    };

    const logOut = () => {
        googleLogout();
        setProfile(null);
        setSuccessfulLogin(false);
        localStorage.removeItem("google_token");
    };

    const [avatarPresent, setAvatarPresent] = useState(false);
    const [talkingHead, setTalkingHead] = useState();
    let head = null;
    useEffect(() => {
        const initializeAvatar = async (initialJson) => {
          // Create the talking head avatar
          setAvatarLoading(true);
          setAvatarPresent(true);
          const nodeAvatar = document.getElementById('avatar');
          if (!nodeAvatar.hasChildNodes()) {
            // Create a new child div
            const childDiv = document.createElement('div');
          
            // Optionally, set properties or styles for the new div
            childDiv.id = "avatarInternal"
          
            // Append the child div to the parent
            nodeAvatar.appendChild(childDiv);
          }
          head = new TalkingHead( nodeAvatar, {
                  ttsEndpoint: "https://texttospeech.googleapis.com/v1beta1/text:synthesize",
                  ttsApikey: "", // <- Change this
                  lipsyncModules: ["en"],
                  cameraView: "upper"
          });
          setTalkingHead(head);
    
            // Load and show the avatar
          try {
            //nodeLoading.textContent = "Loading...";
            //debugger;
            await head.showAvatar( {
              //url: 'https://models.readyplayer.me/64bfa15f0e72c63d7c3934a6.glb?morphTargets=ARKit,Oculus+Visemes,mouthOpen,mouthSmile,eyesClosed,eyesLookUp,eyesLookDown&textureSizeLimit=1024&textureFormat=png',
              //url: "https://models.readyplayer.me/67b8c0f13225af7c010fde0e.glbmorphTargets=ARKit,Oculus+Visemes,mouthOpen,mouthSmile,eyesClosed,eyesLookUp,eyesLookDown&textureSizeLimit=1024&textureFormat=png",
              //url: "https://models.readyplayer.me/67b9af3299f8af884431a503.glb?morphTargets=ARKit,Oculus+Visemes,mouthOpen,mouthSmile,eyesClosed,eyesLookUp,eyesLookDown&textureSizeLimit=1024&textureFormat=png",
              //url: "https://models.readyplayer.me/67b9b0ce124f94955b4d7a18.glb?morphTargets=ARKit,Oculus+Visemes,mouthOpen,mouthSmile,eyesClosed,eyesLookUp,eyesLookDown&textureSizeLimit=1024&textureFormat=png",
              url: 'avaturn.glb',
              body: 'F',
              avatarMood: 'neutral',
              ttsLang: "en-GB",
              ttsVoice: "en-GB-Standard-A",
              lipsyncLang: 'en'
            }, (ev) => {
              if ( ev.lengthComputable ) {
                let val = Math.min(100,Math.round(ev.loaded/ev.total * 100 ));
                setAvatarLoadingProgress(val);
                //nodeLoading.textContent = "Loading " + val + "%";
              }
            });
            setAvatarLoading(false);
            let totalTime = await head.speakText( "Welcome to Plato. Really nice to meet you. Log in to start learning." );
            
            //nodeLoading.style.display = 'none';
          
          } catch (error) {
            setAvatarPresent(true);
            console.log(error);
            //nodeLoading.textContent = error.toString();
          }
        }
        const nodeInternal = document.getElementById('avatarInternal');
        if(!avatarPresent && !nodeInternal)
          initializeAvatar();
      },[]);
    
    return (
        <div>
            {!successfulLogin ? (
                <div className="containerLogin">
                    <Rocket />
                    <div style={{ textAlign: "center", padding: "0 20px" }}>
                        <h1 style={{
                            color: "white",
                            fontSize: "42px",
                            fontWeight: 700,
                            letterSpacing: "8px",
                            margin: "0 0 6px",
                        }}>PLATO</h1>
                        <p style={{
                            color: "rgba(255,255,255,0.55)",
                            fontSize: "11px",
                            letterSpacing: "3px",
                            fontWeight: 500,
                            textTransform: "uppercase",
                            margin: "0 0 32px",
                        }}>YOUR ONLY VIRTUAL TUTOR</p>

                        {/* Glass card */}
                        <div style={{
                            display: "inline-flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "20px",
                            padding: "32px 40px",
                            borderRadius: "20px",
                            background: "rgba(255,255,255,0.07)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
                            marginBottom: "20px",
                        }}>
                            <p style={{ margin: 0, color: "rgba(255,255,255,0.45)", fontSize: "13px", letterSpacing: "0.5px" }}>
                                Sign in to start learning
                            </p>
                            <GoogleLogin onSuccess={handleLoginSuccess} onError={() => console.log('Login Failed')} />
                        </div>

                        <p style={{
                            color: "rgba(255,255,255,0.3)",
                            fontSize: "10px",
                            letterSpacing: "2.5px",
                            fontWeight: 500,
                            textTransform: "uppercase",
                            margin: "0 0 16px",
                        }}>INSTANT &bull; INTERACTIVE &bull; IMMERSIVE &bull; PERSONALIZED</p>

                        {avatarLoading && (
                            <div className="loading-container">
                                <div className="spinner"></div>
                                <p className="progress-text">AVATAR {avatarLoadingProgress}% LOADED</p>
                            </div>
                        )}
                        <div style={{ height: "400px", width: "500px" }}>
                            <div id="avatar"></div>
                        </div>
                    </div>
                </div>
            ) : (
                <Home profile={profile} logOut={logOut} />
            )}
        </div>
    );
};

export default LoginPage;
