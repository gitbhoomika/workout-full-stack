import { useEffect,useState } from "react";
import { useWorkoutcontext } from "../hooks/Useworkoutcontext";
import Workoutform from "../components/Workoutform";
import Workoutdetails from '../components/Workoutdetails'
const Home=()=>{
    
const {workouts,dispatch}= useWorkoutcontext()
useEffect(()=>{
    const fetchWorkouts=async()=>{
        const response=await fetch('/api/workout')
    const json=await response.json()

    if(response.ok){
       dispatch({type:'SET_WORKOUT',payload:json})
    }
    }
    fetchWorkouts();
},[])


    return(
        
        <div className="home">
           <div className="workouts">
            
               {workouts && workouts.map((workout)=>(
<Workoutdetails key={workout._id} workout={workout}/>
                ))}
            
           </div>
           <Workoutform/>
        </div>
    )
}
export default Home;