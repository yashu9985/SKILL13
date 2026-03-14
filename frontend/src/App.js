
import React,{useEffect,useState} from "react";
import axios from "axios";

function App(){

 const [students,setStudents] = useState([]);

 useEffect(()=>{
   axios.get("/api/students")
     .then(res=>setStudents(res.data));
 },[]);

 return(
   <div style={{padding:"20px"}}>
     <h2>Student List (React + Spring Boot)</h2>

     {students.map(s=>(
        <p key={s.id}>
          {s.name} - {s.course}
        </p>
     ))}

   </div>
 );
}

export default App;
