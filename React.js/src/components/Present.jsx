import React, { useRef } from 'react'
function Present(){
    const headingRef=useRef(null)
    const changeText=()=>
    {
        headingRef.current.textContent="hello priyaa apka swagat hai"
    }
    return(
        <>
        <h1 ref={headingRef}>Now</h1>
        <button onClick={changeText}>Change heading</button>

        </>
    )
}
export default Present