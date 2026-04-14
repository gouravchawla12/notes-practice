import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useFormState } from 'react-dom'

function App(){
  const [notesTitle ,setnotesTitle] = useState("")
  const [discription , setdiscription] = useState("")
  const [para , setPara] = useState([])

  const submithandler = (e) => {
    e.preventDefault();
    console.log(notesTitle , discription)
    setPara([...para , {title : notesTitle,discription : discription}] )
  setnotesTitle("")
   setdiscription("")
  } 
    const deleteNote = (indexToDelete) =>{
     const updated = para.filter((_, index) => index !== indexToDelete)
     setPara(updated)
      
    }
  

    
return  ( 
 <div className='parent'>
  
 
 <div className='practice'>

<h1>REACT NOTES PRACTICE</h1>

  <form  onSubmit={submithandler} >
    < input id='title' value={notesTitle} onChange={(e)=> {setnotesTitle(e.target.value)}} type="text" placeholder='Title' />
    <textarea id="discription" rows="4" value={discription} onChange={(e)=>{setdiscription(e.target.value)}} type="text" placeholder="Discription" ></textarea>
    <button className='submit' type = "submit" >submit</button>
  </form>
 </div>

 
   

     <div className="recentNotes">
       <h1>RECENT NOTES</h1>
        <div className="afternotes">

      

   { para.map((elem , index)=>(
     
     <div className='notes' key={index} >
      <h3>{elem.title}  </h3>
      <p>  {elem.discription} </p>
      <button  className = "delete" onClick={()=>deleteNote(index)}>Delete</button>
   
       </div>  
      
      
    ))}
    </div>
 </div>
    




</div>)
}
export default App