const joke = document.querySelector('#joke')
const punchline = document.querySelector('#punchline')
const btn = document.querySelector('#btn')

btn.addEventListener('click', async () => {
    const response = await fetch('/api/v1/random-joke')
    const data = await response.json()
    joke.textContent = data.joke
    punchline.textContent = data.punchline
})