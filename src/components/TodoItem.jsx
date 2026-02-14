function TodoItem({ todo, onDelete }) {
  return (
    <div className="container1">
      <div className="row kg-row">
        <div className="col-6">{todo.name}</div>
        <div className="col-4">{todo.date}</div>

        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger kg-button"
            onClick={() => onDelete(todo.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;