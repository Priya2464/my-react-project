import React from 'react'
function Event(){
    const mouseClick=()=>{
        alert("Welcome")
    }
  return (
    <div>
        <button onMouseOver={mouseClick}>Click me</button>
      
    </div>
  )
}
  export default Event
