import { createAndGiveAttributes } from "../Components/html-elements.js";

/**
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */
export class TodoListItem {

    /** @type {HTMLElement} */
    #element

    /**
     *
     * @param {Todo} todo
     */
    constructor (todo) {

        const id = todo.id

        const todoItem = createAndGiveAttributes("div", {
            class : "todo-item m-3 flex w-[100%]",
        })

        this.#element = todoItem

        const todoItemFirstChildren = createAndGiveAttributes("div", {
            class : "w-[82%]",
        })

        const input = createAndGiveAttributes("input", {
            class : "mr-2",
            type : "checkbox",
            name : "",
            id : `todo-${id}`,
            checked : todo.completed ? '' : null
        })

        const label = createAndGiveAttributes("label", {
            class : "font-bold",
            for : `todo-${id}`
        }, todo.title)

        todoItemFirstChildren.append(input)
        todoItemFirstChildren.append(label)

        const button = createAndGiveAttributes("button", {
            class : "mx-auto bg-red-600 p-[5px] rounded-lg font-bold text-white",
        },"Supprimer")

        todoItem.append(todoItemFirstChildren)
        todoItem.append(button)

        button.addEventListener('click', (e) => this.#remove(e))

        input.addEventListener('click', (e) => this.#checked(e.currentTarget))

        this.#checked(input)

    }

    /**
     *
     * @param {HTMLTimeElement} element
     */
    appendTo (element) {
        element.append(this.#element)
    }

    /**
     *
     * @param {HTMLTimeElement} element
     */
     prependTo (element) {
        element.prepend(this.#element)
    }


    /**
     * 
     * @param {PointerEvent} event
     */
    #remove (event) {
        event.preventDefault()
        this.#element.remove()
    }


    /**
     * 
     * @param {HTMLInputElement} event
     */
    #checked (currentTarget) {
        if (currentTarget.checked) {
            this.#element.classList.add('is-completed')
        }
        else this.#element.classList.remove('is-completed')
    }

}