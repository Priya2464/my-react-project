import{createContext,useContext}from "react"

const UserContext=createContext()
function Bonus(){
    const name="priya"
    return(
        <>
        <UserContext.Provider value={name}>
            <Parent/>
        </UserContext.Provider>
        </>
    )
}
export default Bonus
function Parent(){
    return(
        <>
    <h1>Parent</h1>
    <Child/>
    </>
    )
}
function Child(){
    return(
     <>
    <h1>Child</h1>
    <Greet/>
    </>
    )

}
function Greet(){
    const name=useContext(UserContext)
    return(
        <h1>Hello ,{name}</h1>
   
    )

}
