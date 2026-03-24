import { useSelector } from "react-redux";
import Task from "./Task";

function ListTask() {
  const { tasks, filter } = useSelector((state) => state);

  const filtered =
    filter === "DONE"
      ? tasks.filter((t) => t.isDone)
      : filter === "NOT_DONE"
      ? tasks.filter((t) => !t.isDone)
      : tasks;

  return (
    <div>
      {filtered.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;