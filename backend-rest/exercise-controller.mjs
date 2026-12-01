import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise-model.mjs';

const NOT_FOUND_ERR = {Error: 'Not found'};
const INVALID_REQUEST_ERR = {Error: 'Invalid request'};

const app = express();
app.use(express.json())

const PORT = process.env.PORT;

// Data validation function
function isValid(name, reps, weight, unit, date){
    // Create a new Date from the parameter date (for later comparison)
    const dateCheck = new Date(date);

    if (!name || !reps || !weight || !unit){
        return false;
    } else if (name === '' || typeof name!== "string"){
        return false;
    } else if (reps <= 0 || typeof reps !== "number"){
        return false;
    } else if (weight < 0 || typeof weight !== "number"){
        return false;
    } else if (unit !== "lbs" && unit!== "kgs" && unit!== "miles"){
        return false;
    } else if (Date.parse(date) === NaN){
        return false;
    // Check if the Date created earlier is a valid date
    } else if (Date.parse(dateCheck) !== Date.parse(date)){
        return false;
    } else{
        return true;
    }
}

app.listen(PORT, async () => {
    await exercises.connect(false)
    console.log(`Server listening on port ${PORT}...`);
});

// Create exercise
app.post('/exercises', asyncHandler(async (req, res) =>{
    // Call validation function and then call model function if the request is valid.
    
    if (isValid(req.body.name, req.body.reps,
            req.body.weight, req.body.unit, req.body.date) === true){
        const postExercise = await exercises.createExercise(req.body.name, req.body.reps,
            req.body.weight, req.body.unit, req.body.date
        );
        res.status(201).json(postExercise);
    } else {
        res.status(400).json(INVALID_REQUEST_ERR);
    }
}))

// Get exercises
app.get('/exercises', asyncHandler(async (req, res)=>{
    const getAllExercises = await exercises.getExercises();
    res.status(200).json(getAllExercises);
}))

// Get exercise by ID
app.get('/exercises/:_id', asyncHandler(async (req, res)=>{
    const getExercise = await exercises.getExerciseByID(req.params._id);
    if (getExercise === null){
        res.status(404).json(NOT_FOUND_ERR);
    } else{
        res.status(200).json(getExercise);
    }
}))


// Update exercise by ID
app.put('/exercises/:_id', asyncHandler(async (req, res)=>{
    // Validate input
    if (isValid(req.body.name, req.body.reps,
            req.body.weight, req.body.unit, req.body.date) === true){
        const updateResult = await exercises.updateExercise(req.params._id, req.body);
        res.status(200).json(updateResult);
    } else {
        res.status(400).json(INVALID_REQUEST_ERR);
    }
}))


// Delete exercise by ID
app.delete('/exercises/:_id', asyncHandler(async (req, res)=>{
    const delExercise = await exercises.deleteExercise(req.params._id);
    if (delExercise.deletedCount === 0){
        res.status(404).json(NOT_FOUND_ERR);
    } else {
        res.status(204).json();
    }
}))