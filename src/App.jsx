import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [darkMode, setDarkMode] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const deleteAll = () => {
    setTasks([]);
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = () => {
    setTasks(tasks.map(task => 
      task.id === editingId ? { ...task, text: editText } : task
    ));
    setEditingId(null);
    setEditText('');
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTask();
  };

  const handleEditKeyPress = (e) => {
    if (e.key === 'Enter') saveEdit();
  };

  return (
    <div className={`app-container ${darkMode ? 'dark' : 'light'}`}>
      <div className="background-decoration">
        <div className="circle circle1"></div>
        <div className="circle circle2"></div>
        <div className="circle circle3"></div>
      </div>

      <div className="todo-card">
        <div className="header">
          <h1 className="title">
            <span className="icon">✓</span>
            My Tasks
          </h1>
          <button 
            className="theme-toggle" 
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        <div className="input-section">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className="task-input"
          />
          <button onClick={addTask} className="add-btn">
            <span>+</span> Add
          </button>
        </div>

        <div className="tasks-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p>No tasks yet. Add one to get started!</p>
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                {editingId === task.id ? (
                  <div className="edit-section">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyPress={handleEditKeyPress}
                      className="edit-input"
                      autoFocus
                    />
                    <button onClick={saveEdit} className="save-btn">Save</button>
                    <button onClick={() => setEditingId(null)} className="cancel-btn">Cancel</button>
                  </div>
                ) : (
                  <>
                    <div className="task-content">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleComplete(task.id)}
                        className="checkbox"
                      />
                      <span className="task-text">{task.text}</span>
                    </div>
                    <div className="task-actions">
                      <button onClick={() => startEdit(task)} className="edit-btn">
                        ✏️
                      </button>
                      <button onClick={() => deleteTask(task.id)} className="delete-btn">
                        🗑️
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        {tasks.length > 0 && (
          <div className="footer">
            <div className="task-count">
              {tasks.filter(t => !t.completed).length} task(s) remaining
            </div>
            <button onClick={deleteAll} className="delete-all-btn">
              Clear All
            </button>
          </div>
        )}
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          position: relative;
          overflow: hidden;
          transition: background 0.4s ease;
        }

        .app-container.dark {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .app-container.light {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }

        .background-decoration {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .circle {
          position: absolute;
          border-radius: 50%;
          opacity: 0.1;
          animation: float 20s infinite ease-in-out;
        }

        .circle1 {
          width: 300px;
          height: 300px;
          background: white;
          top: -100px;
          left: -100px;
          animation-delay: 0s;
        }

        .circle2 {
          width: 200px;
          height: 200px;
          background: white;
          bottom: -50px;
          right: -50px;
          animation-delay: 5s;
        }

        .circle3 {
          width: 250px;
          height: 250px;
          background: white;
          top: 50%;
          right: 10%;
          animation-delay: 10s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
          }
          33% {
            transform: translateY(-30px) translateX(30px) scale(1.1);
          }
          66% {
            transform: translateY(30px) translateX(-30px) scale(0.9);
          }
        }

        .todo-card {
          position: relative;
          z-index: 1;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          width: 100%;
          max-width: 600px;
          padding: 40px;
          animation: slideIn 0.5s ease;
        }

        .app-container.dark .todo-card {
          background: rgba(255, 255, 255, 0.95);
        }

        .app-container.light .todo-card {
          background: rgba(255, 255, 255, 0.98);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }

        .title {
          font-size: 2.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .app-container.light .title {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .icon {
          font-size: 2rem;
        }

        .theme-toggle {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          font-size: 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .app-container.light .theme-toggle {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }

        .theme-toggle:hover {
          transform: scale(1.1) rotate(15deg);
        }

        .input-section {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
        }

        .task-input {
          flex: 1;
          padding: 16px 20px;
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
        }

        .task-input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .app-container.light .task-input:focus {
          border-color: #f093fb;
          box-shadow: 0 0 0 3px rgba(240, 147, 251, 0.1);
        }

        .add-btn {
          padding: 16px 28px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .app-container.light .add-btn {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          box-shadow: 0 4px 15px rgba(240, 147, 251, 0.4);
        }

        .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
        }

        .add-btn span {
          font-size: 1.3rem;
        }

        .tasks-list {
          max-height: 400px;
          overflow-y: auto;
          margin-bottom: 20px;
          padding-right: 10px;
        }

        .tasks-list::-webkit-scrollbar {
          width: 8px;
        }

        .tasks-list::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .tasks-list::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 10px;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: #999;
        }

        .empty-icon {
          font-size: 4rem;
          margin-bottom: 15px;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .task-item {
          background: #f8f9fa;
          padding: 16px 20px;
          border-radius: 12px;
          margin-bottom: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
          animation: taskSlideIn 0.3s ease;
        }

        @keyframes taskSlideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .task-item:hover {
          transform: translateX(5px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .task-item.completed {
          opacity: 0.6;
        }

        .task-content {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .checkbox {
          width: 22px;
          height: 22px;
          cursor: pointer;
          accent-color: #667eea;
        }

        .app-container.light .checkbox {
          accent-color: #f093fb;
        }

        .task-text {
          font-size: 1rem;
          color: #333;
        }

        .task-item.completed .task-text {
          text-decoration: line-through;
          color: #999;
        }

        .task-actions {
          display: flex;
          gap: 8px;
        }

        .edit-btn, .delete-btn {
          background: none;
          border: none;
          font-size: 1.3rem;
          cursor: pointer;
          transition: transform 0.2s ease;
          padding: 6px;
        }

        .edit-btn:hover, .delete-btn:hover {
          transform: scale(1.2);
        }

        .edit-section {
          display: flex;
          gap: 8px;
          width: 100%;
        }

        .edit-input {
          flex: 1;
          padding: 10px;
          border: 2px solid #667eea;
          border-radius: 8px;
          font-size: 1rem;
          outline: none;
        }

        .app-container.light .edit-input {
          border-color: #f093fb;
        }

        .save-btn, .cancel-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .save-btn {
          background: #4caf50;
          color: white;
        }

        .save-btn:hover {
          background: #45a049;
        }

        .cancel-btn {
          background: #f44336;
          color: white;
        }

        .cancel-btn:hover {
          background: #da190b;
        }

        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          border-top: 2px solid #e0e0e0;
        }

        .task-count {
          color: #666;
          font-size: 0.95rem;
        }

        .delete-all-btn {
          padding: 10px 24px;
          background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
        }

        .delete-all-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
        }

        @media (max-width: 640px) {
          .todo-card {
            padding: 24px;
          }

          .title {
            font-size: 2rem;
          }

          .input-section {
            flex-direction: column;
          }

          .add-btn {
            width: 100%;
            justify-content: center;
          }

          .footer {
            flex-direction: column;
            gap: 12px;
          }

          .delete-all-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export default App;