import React from 'react'
function List(){
  const students=[
    {id:1,name:"priya",age:18},
    {id:2,name:"Partho",age:40},
  ]
  return(
    <div>
    {
      students.map((student)=>(
        <div key={student.id}>
          <h2>{student.name}</h2>
          <p>{student.age}</p>
        </div>

      ))
    }
    </div>
  )
}
export default List