import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function UpdatePage({exerciseToUpdate}){

    const [name, setName] = useState(exerciseToUpdate.name);
    const [reps, setReps] = useState(exerciseToUpdate.reps);
    const [weight, setWeight] = useState(exerciseToUpdate.weight);
    const [unit, setUnit] = useState(exerciseToUpdate.unit);
    const [date, setDate] = useState(exerciseToUpdate.date?.split('T')[0]);

    const navigate = useNavigate();

    const updateExercise = async() =>{
        event.preventDefault();

        const exercise = {name, reps, weight, unit, date}
        const response = await fetch(
            `/exercises/${exerciseToUpdate._id}`, {
                method: 'PUT',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify(exercise)
            }
        );

        if (response.status === 200){
            alert("Exercise edited successfully!");
        } else{
            alert("Error: Exercise was not edited!");
        }
        navigate('/');
    }

    return(
        <div className = "update-form">
            <form onSubmit={updateExercise}>
                <p>
                    <label htmlFor="name">Name</label>
                        <input id="name"
                            type = "text"
                            value = {name}
                            onChange = {e => setName(e.target.value)}
                        />
                </p>
                <p>
                    <label htmlFor="reps">Reps</label>
                    <input id="reps"
                        type = "number"
                        value = {reps}
                        onChange = {e => setReps(e.target.valueAsNumber)}
                    />
                </p>
                <p>
                    <label htmlFor="weight">Weight</label>
                    <input id="weight" 
                        type = "number"
                        value = {weight}
                        onChange = {e => setWeight(e.target.valueAsNumber)}
                    />
                </p>
                <p>
                    <label htmlFor="unit">Unit</label>
                    <select id="unit" onChange ={e => setUnit(e.target.value)}>
                        <option value="lbs">lbs</option>
                        <option value="kgs">kgs</option>
                        <option value="miles">miles</option>
                    </select>
                </p>
                <p>
                    <label htmlFor="date">Date</label>
                    <input id="date"
                        type = "date"
                        value = {date}
                        onChange = {e => setDate(e.target.value)}
                    />
                </p>
                <p>
                    <button id="update">Update</button>
                </p>
            </form>
        </div>
    );

}
export default UpdatePage;