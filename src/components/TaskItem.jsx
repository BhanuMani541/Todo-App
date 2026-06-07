function TaskItem({
  item,
  deleteTask,
  toggleComplete,
  editId,
  editText,
  setEditText,
  startEdit,
  saveEdit,
}) {
  return (
    <li className={item.completed ? "completed" : ""}>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => toggleComplete(item.id)}
      />

      {editId === item.id ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <button onClick={() => saveEdit(item.id)}>
            Save
          </button>
        </>
      ) : (
        <>
          <span>{item.text}</span>

          <button onClick={() => startEdit(item)}>
            Edit
          </button>
        </>
      )}

      <button onClick={() => deleteTask(item.id)}>
        Delete
      </button>
    </li>
  );
}

export default TaskItem;