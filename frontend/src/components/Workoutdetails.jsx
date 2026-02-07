import { useWorkoutcontext } from "../hooks/Useworkoutcontext"
const Workoutdetails=({ workout })=>{
const {dispatch}=useWorkoutcontext()

const handleClick= async ()=>{
    const response=await fetch('/api/workout/'+workout._id,{
        method:'DELETE'
    })
    const json=await response.json()
    if(response.ok){
dispatch({type:'DELETE_WORKOUT',payload:json})
    }
}




    return(
        <div className="workout-details">
            <h4>{workout.title}</h4>
            <p><strong>Load(kg):</strong>{workout.load}</p>
            <p><strong>Reps:</strong>{workout.reps}</p>
            <p>{workout.createdAt}</p>
            <span onClick={handleClick}>delete</span>
        </div>
    )
}    

export default Workoutdetails