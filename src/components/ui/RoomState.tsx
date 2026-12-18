"use client";

import {createContext,useContext,useState,type ReactNode} from "react";

function useSettings(){
  const [colours,setColours]=useState([0,3,4,3]);
  const [evening,setEvening]=useState(false);
  const [split,setSplit]=useState(0);
  const [sheen,setSheen]=useState(0);
  const [angle,setAngle]=useState(0);
  const [photoOpen,setPhotoOpen]=useState(false);
  const [ready,setReady]=useState(false);
  const [details,setDetails]=useState([false,false]);
  return {colours,setColours,evening,setEvening,split,setSplit,sheen,setSheen,
    angle,setAngle,photoOpen,setPhotoOpen,ready,setReady,details,setDetails};
}
const Room=createContext<ReturnType<typeof useSettings>|null>(null);
export function RoomProvider({children}:{children:ReactNode}){
  const settings=useSettings();
  return <Room.Provider value={settings}>{children}</Room.Provider>;
}
export function useRoom(){
  const settings=useContext(Room);
  if(!settings)throw Error("RoomProvider missing");
  return settings;
}
