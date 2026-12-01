import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Tab from "./components/Tab";
import Add from "./components/Add";
import List from "./components/List";

const LOCAL_STORAGE_KEY = "mindx-todo-list";

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error loading todos from localStorage:", error);
      return [];
    }
  });
  const [activeTab, setActiveTab] = useState("All");
  const [inputValue, setInputValue] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error("Error saving todos to localStorage:", error);
    }
  }, [todos]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), text: trimmed, active: true },
    ]);
    setInputValue("");
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, active: !todo.active } : todo,
      ),
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleDeleteAllCompleted = () => {
    setTodos((prev) => prev.filter((todo) => todo.active));
  };

  const filteredTodos = todos.filter((todo) => {
    if (activeTab === "Active") return todo.active;
    if (activeTab === "Completed") return !todo.active;
    return true;
  });

  const hasCompletedTodos = todos.some((todo) => !todo.active);

  return (
    <div className="todo-container">
      <Header title="#todo" />
      <Tab activeTab={activeTab} onChangeTab={setActiveTab} />
      {activeTab !== "Completed" && (
        <Add
          inputValue={inputValue}
          onChangeInput={setInputValue}
          onAddTodo={handleAddTodo}
        />
      )}
      <List
        todos={filteredTodos}
        activeTab={activeTab}
        hasCompletedTodos={hasCompletedTodos}
        onToggleTodo={handleToggleTodo}
        onDeleteTodo={handleDeleteTodo}
        onDeleteAllCompleted={handleDeleteAllCompleted}
      />
    </div>
  );
}

export default App;
