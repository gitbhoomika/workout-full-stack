const express = require('express');
const mongoose=require('mongoose')
const cors=require('cors')
require('dotenv').config()
const workoutroutes=require('./routes/workout')
const app=express();

const port=8000;
app.use(cors())
app.use(express.json())


app.use('/api/workout',workoutroutes)

mongoose.connect(process.env.MONG_URI)
.then(()=>{
    app.listen(8000,()=>{
    console.log('connected to db and listening on port  ',process.env.PORT);
})

})
.catch((error)=>{
    console.log(error)
})



