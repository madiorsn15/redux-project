import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/actions";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!description.trim()) return;
    dispatch(addTask({ id: Date.now(), description, isDone: false }));
    setDescription("");
  };

  return (
    <div className="add-task">
      <input
        type="text"
        placeholder="Ajouter tâche..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAdd}>Ajouter</button>
    </div>
  );
}

export default AddTask;