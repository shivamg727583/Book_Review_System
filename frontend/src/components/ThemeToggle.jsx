import {  useEffect, useContext } from "react";
import { BsSun, BsSunFill } from 'react-icons/bs';
import { ThemeContext } from "../context/ThemeContext";


export default function ThemeToggle() {
   const { dark, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    if(dark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <button onClick={toggleTheme} className="px-4 py-2 active:cursor-context-menu hover:cursor-pointer  rounded">
      {dark ? <BsSun /> : <BsSunFill />}
      
    </button>
  );
}
