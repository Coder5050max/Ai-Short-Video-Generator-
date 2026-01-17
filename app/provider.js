"use client"
import { onAuthStateChanged } from "firebase/auth"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import {auth} from '../configs/firebaseConfig'
import { useEffect,useContext,useState } from "react"
import { ConvexProvider, ConvexReactClient, useMutation } from "convex/react";
import {api} from '@/convex/_generated/api'





import React from 'react'
import { AuthContext } from "./_context/AuthContext"

function Provider({children}) {
  const [user,setUser] = useState();

  const CreateUser = useMutation(api.users.CreateNewUser);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async(user) => {
      console.log(user);
     
      setUser(user);
      const result = await CreateUser ({
        name:user?.displayName,
        email:user?.email,
        pictureURL:user?.photoURL,
        credits:3
      });
      console.log(result);
      setUser(result);
    
    })
    return () => unsubscribe();
  }, [])
  

  return (
    <div>
    
      <AuthContext.Provider value={{user}}>
         <NextThemesProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </NextThemesProvider>
          </AuthContext.Provider>
           
    </div>
    
  )
}

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  return context; 
}

export default Provider
