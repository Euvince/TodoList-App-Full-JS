/**
 *
 * @param {string} uri
 * @param {string} method
 * @param {Object} options
 */
export async function fetchJSON (uri, method, options = {}) {
    const headers = {
        "method" : method,
        "accept" : "application/json",
        "Content-Type" : "application/json",
    }

    const response = await fetch(uri, {headers, ...options})
    if (response.ok) return await response.json()
    else throw new Error("Erreur serveur")
}