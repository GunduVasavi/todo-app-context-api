const { createContext } = require("react");
const TodoContext = createContext();
export const TodoProvider = () => {
    const[todos,setTodos] = useState([]);

    const addTodo =(text) =>{s
        setTodos([...Todos,{id:Date.now(),text,completed: false}])

    }
    const toggleTodo = (id) =>{
        const completedTodos = todos.map((todo) => todo.id === id ? {...todo, completed: true }: todo)
        setTodos(completedTodos)
        
    }
    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id))
    }

    return (
        <TodoContext.Provider>
        {}
        </TodoContext.Provider>
    )
}
export const  useTodos = () => useContext (TodoContext)