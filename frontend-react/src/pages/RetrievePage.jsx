import { useState, useEffect } from "react";
import ExerciseTable from "../components/ExerciseTable";
import { useNavigate } from 'react-router-dom';

function RetrievePage({setExerciseToEdit}){

    const [exercises, getExercises] = useState([]);

    const navigate = useNavigate();

    const loadExercises = async () =>{
        const response = await fetch('/exercises');
        const exercises = await response.json();
        getExercises(exercises);
    }

    useEffect(() =>{
        loadExercises();
    }, []);

    // Function for handling deletion of an exercise
    const onDelete = async (_id) => {
        const response = await fetch(`/exercises/${_id}`, {method: 'DELETE'});
        if (response.status === 204){
            getExercises(exercises.filter(e => e._id !== _id));
        }
    }

    // Function for handling updating of an exercise
    const onEdit = async exerciseToUpdate =>{
        setExerciseToEdit(exerciseToUpdate);
        navigate("/update");
    }

    return (
        <>
            <h3>Exercise Table</h3>
            <ExerciseTable exercises={exercises} onDelete={onDelete} onEdit={onEdit}></ExerciseTable>
        </>
    );

}

export default RetrievePage;