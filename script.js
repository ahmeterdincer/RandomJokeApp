const joke = document.getElementById('joke');
const button = document.querySelector('#new-joke');
const result = document.getElementById('result');

async function fetchJoke() {
    try {
        joke.textContent = `joke is loading...`;
        button.textContent = 'Loading...';
        button.disabled = true;
        const url = 'https://official-joke-api.appspot.com/random_joke'
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP Hatası: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        button.disabled = false;
        joke.textContent = `${data.setup}`;
        result.textContent = `${data.punchline}`;
        result.style.display = 'block';
        button.textContent = 'Get Joke';

    } catch (error) {
        joke.textContent = 'Try again later';
        button.disabled = false;
        button.textContent = 'Get Joke';
        alert('Error message: ' + error.message);
    }
}

button.addEventListener('click', fetchJoke);
