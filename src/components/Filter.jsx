import { useDispatch } from "react-redux";
import { filterTask } from "../redux/actions";

function Filter() {
  const dispatch = useDispatch();

  return (
    <div className="filter">
      <button onClick={() => dispatch(filterTask("ALL"))}>Toutes</button>
      <button onClick={() => dispatch(filterTask("DONE"))}>Faites</button>
      <button onClick={() => dispatch(filterTask("NOT_DONE"))}>
        Pas faites
      </button>
    </div>
  );
}

export default Filter;