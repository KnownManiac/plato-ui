import React, { useState, useEffect } from 'react';
import { GoogleLogin, useGoogleLogin, googleLogout } from '@react-oauth/google';
import Home from '../home/Home';
import axios from 'axios';

const LoginPage = () => {
    const [successfulLogin, setSuccessfulLogin] = useState(false);
    const [ user, setUser ] = useState([]);
    const [ profile, setProfile ] = useState([]);

    const login = useGoogleLogin({
        onSuccess: (codeResponse) => {
            setUser(codeResponse);
            setSuccessfulLogin(true);
        },
        onError: (error) => console.log('Login Failed:', error)
    });

    useEffect(
        () => {
            if (user.access_token) {
                axios
                    .get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${user.access_token}`, {
                        headers: {
                            Authorization: `Bearer ${user.access_token}`,
                            Accept: 'application/json'
                        }
                    })
                    .then((res) => {
                        setProfile(res.data);
                    })
                    .catch((err) => console.log(err));
            }
        },
        [ user ]
    );

    // log out function to log the user out of google and set the profile array to null
    const logOut = () => {
        googleLogout();
        setProfile(null);
        setSuccessfulLogin(false);
    };

    return (
        <div>           
            {!successfulLogin && 
            <div style={{ textAlign: "center", margin: "20px" }}>
              <h1 style={{textAlign: "center"}}>PLATO</h1>
              <img
                src="./avatar.jpg"
                alt="Avatar"
                style={{ borderRadius: "50%" , width:"70px", height:"70px"}}
              />             
              <br />
              <br />
              <div style={{display:"flex", justifyContent: "center",alignContent:"center",alignItems:"center"}}>
                {(
                    <button onClick={() => login()}>Sign in with Google 🚀 </button>
                )}
              </div>
            </div>}
            {successfulLogin &&
              <div>
                <Home profile={profile} logOut={logOut}/>
              </div>
            }      
        </div>
    )
}
export default LoginPage;