const Workout=require('../models/workoutModel')
//get all workouts
const getWorkouts=async(req,res)=>{
    const workouts=await Workout.find({}).sort({createdAt:-1})
res.status(200).json(workouts)
}

//get a single workout
const getWorkout=async(req,res)=>{
    const { id }=req.params
    const workout=await Workout.findById(id)
    if(!workout){ 
        return res.status(404).json({error:'no such workout'})
    }
    res.status(200).json(workout)
}




//create new workout
const createWorkout=async(req,res)=>{
    const {title,reps,load}=req.body

    let emptyfields=[]
    if(!title){
        emptyfields.push('title')
    }
    if(!reps){
        emptyfields.push('reps')
    }
    if(!load){
        emptyfields.push('load')
    }
    if(emptyfields.length>0){
        return res.status(400).json({error:'please fill all fields',emptyfields})
    }
        try{
    const workout=await Workout.create({title,reps,load})
       res.status(200).json(workout)
    }
        catch(error){
    res.status(400).json({error:error.message})
        }
        
    }
//delete workout
 const deleteWorkout=async(req,res)=>{
    const {id}=req.params;
    const workout=await Workout.findOneAndDelete({_id:id})
if(!workout){ 
        return res.status(400).json({error:'no such workout'})
    }
    res.status(200).json(workout)
}

//update workout
const updateWorkout=async(req,res)=>{
    const{id}=req.params
    const workout=await Workout.findOneAndUpdate({_id:id},{
        ...req.body
    })
    if(!workout){ 
        return res.status(400).json({error:'no such workout'})
    }
    res.status(200).json(workout)
}



    module.exports={
        getWorkouts,
        getWorkout,
        createWorkout,
        deleteWorkout,
         updateWorkout
    }