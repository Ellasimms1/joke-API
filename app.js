const express = require('express')
const app = express() // (1)creates express application
const port = 3000

const jokes = [
    {
        id: 1,
        joke: "Why did the scarecrow win an award?",
        punchline: "Because he was outstanding in his field."
    },
    {
        id: 2,
        joke: "Why did the bicycle fall over?",
        punchline: "Because it was two-tired."
    },
    {
        id: 3,
        joke: "Why don't skeletons fight each other?",
        punchline: "They don't have the guts."
    },
    {
    id: 4,
    joke: "Why did the math book look sad?",
    punchline: "Because it had too many problems."
    }
];
app.use(express.static('public'))//(2)display the public folder

app.get('/api/v1/random-joke', (request, response) => {
    const randomJoke = Math.floor(Math.random() * jokes.length)
    response.send(jokes[randomJoke])
})

app.listen(port, () => console.log(`http://localhost:${port}`))
