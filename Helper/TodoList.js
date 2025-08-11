import { createAndGiveAttributes } from "../Components/html-elements.js"
import { cloneTemplate } from "../Functions/custom-functions.js"
import { TodoListItem } from "./TodoListItem.js"
import { TodoListItemWithTemplate } from "./TodoListItemWithTemplate.js"


/**
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */
export class TodoList {

    /** @type {Todo[]} */
    #todos

    /** @type {HTMLUListElement} */
    #todosListUL

    /**
     * 
     * @param {Todo[]} todos
     */
    constructor (todos) {
        this.#todos = todos
    }

    /**
     * 
     * @param {HTMLElement} element
     */
    appendTo (element) {

        /* const html = `
            <form class="form w-[100%] my-2 p-3" action="">
                <input class="p-2 outline-none text-sm font-bold rounded-lg w-[90%]" type="text" placeholder="Nouvelle tâche" name="todo-title">
                <button class="text-white p-[5px] font-bold  bg-sky-600 rounded-lg">Ajouter</button>
            </form>
            <div class="links mx-2">
                <a href="#" class="active p-[5px] font-bold rounded-lg" data-filter="all">Toutes</a>
                <a href="#" class="p-[5px] font-bold" data-filter="todo">À faire</a>
                <a href="#" class="p-[5px] font-bold" data-filter="done">Complétées</a>
            </div>
            <div class="todos-ul my-8">

            </div>
        ` */

        // element.innerHTML = html

        element.append(
            cloneTemplate("todosList")
        )

        const form = document.querySelector('.form')
        const todosUL = document.querySelector('.todos-ul')
        this.#todosListUL = todosUL

        try {
            if (this.#todos.length > 0) {
                const chargementText = createAndGiveAttributes('div', {
                    'class' : "bg-green-300 w-[95%] m-4 rounded-lg p-3 font-bold text-white"
                }, "Chargement des tâches...")
                this.#todosListUL.prepend(chargementText)
                setTimeout(() => {
                    chargementText.remove()
                    for (let todo of this.#todos) {
                        const todoListItemWithTemplate = new TodoListItemWithTemplate(todo)
                        todoListItemWithTemplate.appendTo(this.#todosListUL)
                    }
                }, 2000)
            }
            else {
                const alertError = createAndGiveAttributes('div', {
                    'class' : "bg-red-300 w-[95%] m-4 rounded-lg p-3 font-bold text-white"
                },"Impossible de récupérer les tâches")
                todosUL.prepend(alertError)
            }
        }
        catch (e) {
            console.log({cause : e})
            const alertError = createAndGiveAttributes('div', {
                'class' : "bg-red-300 w-[95%] m-4 rounded-lg p-3 font-bold text-white"
            }, "Une erreur est survenue")
            todosUL.prepend(alertError)
        }

        form.addEventListener('submit', (e) => this.#createTodo(e))


        document.querySelectorAll('.links > a').forEach((link) => {
            link.addEventListener('click', (e) => {
                // console.log(e.currentTarget)
                this.#filteredTodos(e)
            })
        })

    }

    /**
     * 
     * @param {SubmitEvent} e
     */
    #createTodo (e) {
        e.preventDefault()
        const form = e.currentTarget
        const formData = new FormData(form)
        const todoTitle = formData.get('todo-title').toString().trim()
        if (todoTitle !== "") {
            const todo = {
                id : Date.now(),
                title : todoTitle,
                completed : false
            }
            new TodoListItemWithTemplate(todo).prependTo(this.#todosListUL)

            // Using Local Storage
            // localStorage.setItem(todo.id, JSON.stringify(todo))

            form.reset()
        }
    }


    /**
     * 
     * @param {PointerEvent} currentTarget
     */
    #filteredTodos (e) {

        e.preventDefault()
        e.currentTarget.parentElement.querySelector('.active').classList.remove('active')
        e.currentTarget.classList.add('active')

        const attribute = e.currentTarget.getAttribute('data-filter')

        if (attribute === "todo") {
            // console.log(attribute)
            this.#todosListUL.classList.add('hide-completed')
            this.#todosListUL.classList.remove('hide-todo')
        }
        else if (attribute === "done") {
            // console.log(attribute)
            this.#todosListUL.classList.add('hide-todo')
            this.#todosListUL.classList.remove('hide-completed')
        }
        else {
            this.#todosListUL.classList.remove('hide-todo')
            this.#todosListUL.classList.remove('hide-completed')
        }

    }

}