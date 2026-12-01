function Add({ inputValue, onChangeInput, onAddTodo }) {
  return (
    <form className="add-form" onSubmit={onAddTodo}>
      <input
        type="text"
        className="add-input"
        value={inputValue}
        onChange={(e) => onChangeInput(e.target.value)}
        placeholder="Add details"
      />
      <button type="submit" className="add-btn">
        Add
      </button>
    </form>
  );
}

export default Add;
