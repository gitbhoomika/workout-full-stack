import { useState } from "react"
import { useWorkoutcontext } from "../hooks/Useworkoutcontext"

const Workoutform=()=>{
    const {dispatch}=useWorkoutcontext()
    const [title,setTitle]=useState('')
    const [reps,setReps]=useState('')
    const [load,setLoad]=useState('')
    const [error,setError]=useState(null) 
    const [emptyfields,setEmptyfields] =useState([])
    const handleSubmit=async(e)=>{
        e.preventDefault()

        const workout={title,reps,load}
        const response=await fetch('/api/workout',{
            method:'POST',
            body:JSON.stringify(workout),
            headers:{
                'Content-Type':'application/json'
            }
        })

        const json=await response.json()
        if(!response.ok){
            setError(json.error)
        }
        if(response.ok){
            setTitle('')
            setReps('')
            setLoad('')

            setError(null)
            console.log('new workout added',json)
            dispatch({type:'CREATE_WORKOUT',payload:json})
        }
    }

    return(
<form  className="create" onSubmit={handleSubmit}>
    <h3>Add a New Workout</h3>
    <label >Exercise Title:</label>
    <input
     type="text" 
     onChange={(e)=>setTitle(e.target.value)}
     value={title}
     className={emptyfields.includes('title')?'error':''}
     />

     <label >Load (in kg)</label>
    <input
     type="Number" 
     onChange={(e)=>setLoad(e.target.value)}
     value={load}
     className={emptyfields.includes('load')?'error':''}
     />

     <label >Reps:</label>
    <input
     type="number" 
     onChange={(e)=>setReps(e.target.value)}
     value={reps}
     className={emptyfields.includes('reps')?'error':''}
     />
     <button>Add Workout</button>
     {error && <div className="error">{error}</div>}
</form>
    )
}

export default Workoutform