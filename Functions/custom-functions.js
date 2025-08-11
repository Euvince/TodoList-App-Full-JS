/**
 * 
 * @param {string} id
 * @returns {HTMLTemplateElement}
 */
export function cloneTemplate (id) {
    return document.getElementById(id).content.cloneNode(true)
}