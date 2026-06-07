function AddTask({ task, setTask, addTask }) {
    return (
        <div className="add-task">
            <input
            type="text"
            placeholder="Enter a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTask}>
                Add Task
            </button>
        </div>
    );
}

export default AddTask;