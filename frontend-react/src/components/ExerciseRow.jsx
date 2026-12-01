import { MdModeEdit, MdDelete } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function exerciseRow({rowItem, onDelete, onEdit}){
    const navigate = useNavigate();

    return(
        <tr>
            <td>{rowItem.name}</td>
            <td>{rowItem.weight}</td>
            <td>{rowItem.reps}</td>
            <td>{rowItem.unit}</td>
            <td>{rowItem.date?.split('T')[0]}</td>
            <td className="edit-icon"><MdModeEdit onClick={() => {onEdit(rowItem)}}/></td>
            <td className="delete-icon"><MdDelete onClick={() => {onDelete(rowItem._id)}}/></td>
        </tr>
    );
}

export default exerciseRow;