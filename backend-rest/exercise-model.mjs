// Get the mongoose object
import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_DB_NAME = 'exercise_db';
const EXERCISE_COLLECTION = 'exercises';
const EXERCISE_CLASS = 'Exercise';

let connection = undefined;
let Exercise = undefined;

/**
 * This function connects to the MongoDB server.
 */
async function connect(){
    try{
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING);
        connection = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
        Exercise = createModel();
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

// Create schema
function createModel(){
    const exerciseSchema = mongoose.Schema({
        name: {type: String, required: true},
        reps: {type: Number, required: true},
        weight: {type: Number, required: true},
        unit: {type: String, required: true},
        date: {type: Date, required: true}
    })
    return mongoose.model(EXERCISE_CLASS, exerciseSchema);
}
// Function for creating an exercise
async function createExercise(name, reps, weight, unit, date = Date.now){
    const exercise = new Exercise({name: name, reps: reps, weight: weight, unit: unit, date: date});
    return exercise.save();
}

// Function for getting all the exercises
async function getExercises(){
    const queryResult = Exercise.find();
    return queryResult.exec();
}

// Function for getting an exercise by ID
async function getExerciseByID(id){
    const queryResult = Exercise.findOne({_id: id});
    return queryResult.exec();
}

// Function for updating an exercise by ID
async function updateExercise(id, update){
    const queryResult = Exercise.findOneAndUpdate({_id: id}, update, {returnDocument: 'after'});
    return queryResult.exec();
}

// Function for deleting an exercise
async function deleteExercise(id){
    const queryResult = Exercise.deleteOne({_id: id});
    return queryResult.exec();
}

export { connect, createExercise, getExercises, getExerciseByID, updateExercise, deleteExercise };
