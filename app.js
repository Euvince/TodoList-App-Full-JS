import { TodoList } from "./Classes/TodoList.js"
import { createAndGiveAttributes } from "./Components/html-elements.js"
import { fetchJSON } from "./Services/api.js"


const firstSection = document.getElementById('todos-list')

async function main () {
    try {
        const todos = await fetchJSON("https://jsonplaceholder.typicode.com/todos?_limit=5", "GET")
        console.log(todos)
        // localStorage.setItem("todos", JSON.stringify(todos))
        const todoList = new TodoList(todos)
        todoList.appendTo(firstSection)
    }
    catch (e) {
        console.log({cause : e})
        const alertError = createAndGiveAttributes('div', {
            'class' : "bg-red-300 w-[95%] m-4 rounded-lg p-3 font-bold text-white"
        },"Une erreur est survenue")
        firstSection.prepend(alertError)
    }
}

await main()