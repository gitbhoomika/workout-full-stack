import { Workoutcontext } from "../context/Workoutcontext";
import { useContext } from "react";


export const useWorkoutcontext=()=>{
    const context=useContext(Workoutcontext)

if(!context){
    throw Error('useWorkoutcontext must be usd inside an WorkoutcontextProvider')
}

    return context 
}