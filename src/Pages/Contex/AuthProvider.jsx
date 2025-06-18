import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../../firebase.init";
import { Authcontex } from "./Authcontex";
import { useEffect, useState } from "react";

const AuthProvider = ({ children }) => {
    const[user,setUser]=useState(null)
    const[loading,setloading]=useState(true)
  const provider = new GoogleAuthProvider();

  const createuser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const Googlelogin = () => {
      setloading(true)
    return signInWithPopup(auth, provider);
  };
  const upadeteuser=(updatadata)=>{
        return updateProfile(auth.currentUser,updatadata)
      }

   const logOut = () => {
     setloading(true)
    return signOut(auth);
   
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setloading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const userInfo = {
    createuser,
    login,
    Googlelogin,
    user,
    setUser,
    loading,
    setloading,
    logOut,
    upadeteuser
  };

  return <Authcontex value={userInfo}>{children}</Authcontex>;
};

export default AuthProvider;
