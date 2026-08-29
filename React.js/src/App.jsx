import React from "react";
import { Routes, Route } from "react-router-dom"
import Navbar from"./components/Navbar";
import Footer from"./components/Footer";
import Home from"./components/Home";
import Course from"./components/Course";
import Login from"./components/Login";
import Bonus from"./components/Bonus";
import Present from"./components/Present";
import Event from"./components/Event";
import Form from"./components/Form";
import List from"./components/List";
import Card from"./components/Card";
import Signup from"./components/Signup";

//import Signup from"./components/Signup";
function App(){
  const user=true
return(
   <Routes>
    {user &&(
      <>
       <Route path="/" element={<Home/>} />
       <Route path="/course" element={<Course />} />
       <Route path="/List"element={<List />} /> 
           </>
         )}

      <Route path="/Login" element={<Login />} />      
      <Route path="/signup"element={<Signup />} />               
    </Routes> 
)
}
export default App;