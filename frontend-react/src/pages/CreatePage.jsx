import {useState} from 'react'
import { useNavigate } from 'react-router-dom';

function CreatePage(){

    const [name, setName] = useState('');
    const [reps, setReps] = useState('');
    const [weight, setWeight] = useState('');
    const [unit, setUnit] = useState('');
    const [date, setDate] = useState('');

    const navigate = useNavigate();

    const createExercise = async() =>{
        event.preventDefault();
        const newExercise = {name, reps, weight, unit, date}
        const response = await fetch('/exercises', {
            method: "POST",
            headers: {'Content-type': 'application/json'},
            body: JSON.stringify(newExercise)
            }
        );
        // Display alerts for either a successful creation or failed creation
        if (response.status === 201){
            alert("Exercise created successfully!");
        } else{
            alert("Error: Exercise was not created!");
        }
        // Navigate back to /
        navigate('/');
    }


    return(
        <div className = "create-form">
            <form onSubmit = {createExercise}>
                <fieldset>
                    <legend>Create Exercise</legend>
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
                            <option></option>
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
                        <button id="create" >Create</button>
                    </p>
                </fieldset>
            </form>
        </div>
    );
}

export default CreatePage;