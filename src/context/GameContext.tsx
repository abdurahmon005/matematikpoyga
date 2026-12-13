import React,{createContext,useContext,useEffect,useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {CARS} from '../data/cars';
type State={coins:number;owned:string[];selected:string;premium:boolean};
type GameContextType=State & {ready:boolean;award:(n:number)=>void;buy:(id:string)=>boolean;select:(id:string)=>void};
const initial:State={coins:124,owned:['red'],selected:'red',premium:false};
const Context=createContext<GameContextType|null>(null);
export function GameProvider({children}:{children:React.ReactNode}){
 const [state,setState]=useState<State>(initial);const [ready,setReady]=useState(false);
 useEffect(()=>{AsyncStorage.getItem('mathrace-save-v1').then(raw=>{if(raw){try{setState({...initial,...JSON.parse(raw)})}catch{}}}).finally(()=>setReady(true))},[]);
 useEffect(()=>{if(ready)AsyncStorage.setItem('mathrace-save-v1',JSON.stringify(state)).catch(console.warn)},[state,ready]);
 const award=(n:number)=>setState(s=>({...s,coins:s.coins+n}));
 const buy=(id:string)=>{const car=CARS.find(c=>c.id===id);if(!car||state.owned.includes(id)||state.coins<car.price)return false;setState(s=>({...s,coins:s.coins-car.price,owned:[...s.owned,id],selected:id}));return true};
 const select=(id:string)=>setState(s=>s.owned.includes(id)?{...s,selected:id}:s);
 return <Context.Provider value={{...state,ready,award,buy,select}}>{children}</Context.Provider>
}
export function useGame(){const ctx=useContext(Context);if(!ctx)throw Error('GameProvider required');return ctx}
