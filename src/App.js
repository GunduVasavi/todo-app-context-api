import "./App.css";
import AddTodo from "./components/AddTodo.jsx";
import { TodoProvider } from "./context/TodoContext";


function App() {
  return (
    <div className="App">
      <TodoProvider>
         <AddTodo/>
      </TodoProvider>
    
      </div>
  );
}

export default App;