/**
 * 
 * @param {string} tagName
 * @param {string} text
 * @param {string} color
 * @param {string} fontWeight
 * @param {Object} styles
 * @returns {HTMLElement}
 */
export function createElement (tagName, text = "", color = "", fontWeight = "", styles = {}) {
    const element = document.createElement(tagName)
    element.innerText = text
    for (const [key, value] of Object.entries(styles)) {
        element.style.key = value
    }

    element.style.color = color
    element.style.fontWeight = fontWeight

    return element
}


/**
 * 
 * @param {string} tagName
 * @param {Object} attributes
 */
export function createAndGiveAttributes (tagName, attributes = {}, text = "") {
    const element = document.createElement(tagName)
    for (const [key, attribute] of Object.entries(attributes)) {
        if (attribute !== false && attribute !== null) element.setAttribute(key, attribute)
    }
    element.innerText = text
    return element
}