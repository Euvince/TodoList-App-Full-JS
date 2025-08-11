import { cloneTemplate } from "../Functions/custom-functions.js";

/**
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} completed
 */
export class TodoListItemWithTemplate {

    /** @type {HTMLElement} */
    #element

    /**
     *
     * @param {Todo} todo
     */
    constructor (todo) {

        const id = todo.id

        const todoItem = cloneTemplate("todoItem").firstElementChild

        this.#element = todoItem

        const todoItemFirstChildren = todoItem.querySelector('div:first-child')

        const input = todoItemFirstChildren.querySelector('input')

        // On pouvait boucler mais le template nous facilite la tâche

        /* const inputAttributes = {
            class : "mr-2",
            type : "checkbox",
            name : "",
            id : `todo-${id}`,
            checked : todo.completed ? '' : null
        }

        for (const [key, attribute] of Object.entries(inputAttributes)) {
            input.setAttribute(key, attribute)
        } */

        input.setAttribute('id', `todo-${id}`)
        if (todo.completed === true) input.setAttribute('checked', '')

        const label = todoItemFirstChildren.querySelector('label')
        label.setAttribute('for', `todo-${id}`)
        label.innerText = todo.title

        const button = todoItem.querySelector('button')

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