import ExerciseRow from "./ExerciseRow";

function exerciseTable({exercises, onDelete, onEdit}){
    return(
        <table className="exercise-table">
            <caption>Exercises</caption>
            <thead>
                <tr>
                    <td>Name</td>
                    <td>Reps</td>
                    <td>Weight</td>
                    <td>Unit</td>
                    <td>Date</td>
                    <td></td>
                    <td></td>
                </tr>
            </thead>
            <tbody>
                {exercises.map((rowItem, index) => <ExerciseRow rowItem={rowItem} onDelete={onDelete} onEdit={onEdit} key={index}/>)}
            </tbody>
        </table>
    );
}

export default exerciseTable;