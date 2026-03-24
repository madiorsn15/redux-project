import { useDispatch } from "react-redux";
import { toggleTask, editTask, deleteTask } from "../redux/actions";
import { useState } from "react";

function Task({ task }) {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  return (
    <div className={`task ${task.isDone ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {editMode ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button
            className="save-btn"
            onClick={() => {
              dispatch(editTask(task.id, newDesc));
              setEditMode(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span>{task.description}</span>
          <button className="edit-btn" onClick={() => setEditMode(true)}>
            Edit
          </button>
          <button
            className="delete-btn"
            onClick={() => dispatch(deleteTask(task.id))}
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default Task;