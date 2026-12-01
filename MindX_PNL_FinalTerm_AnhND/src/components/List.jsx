function List({
  todos,
  activeTab,
  hasCompletedTodos,
  onToggleTodo,
  onDeleteTodo,
  onDeleteAllCompleted,
}) {
  const isCompletedTab = activeTab === "Completed";

  return (
    <>
      <ul className="todo-list">
        {todos.map((todo) => {
          const isCompleted = !todo.active;
          return (
            <li
              key={todo.id}
              className={`todo-item ${isCompleted ? "completed" : ""}`}
            >
              <label className="todo-label">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={isCompleted}
                  onChange={() => onToggleTodo(todo.id)}
                />
                <span className="todo-text">{todo.text}</span>
              </label>

              {isCompletedTab && (
                <button
                  type="button"
                  className="delete-item-btn"
                  onClick={() => onDeleteTodo(todo.id)}
                  aria-label="Delete task"
                  title="Xóa task"
                >
                  Delete
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {isCompletedTab && hasCompletedTodos && (
        <div className="delete-all-wrapper">
          <button
            type="button"
            className="delete-all-btn"
            onClick={onDeleteAllCompleted}
          >
             Delete all
          </button>
        </div>
      )}
    </>
  );
}

export default List;
