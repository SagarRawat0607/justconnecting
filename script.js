const btn = document.getElementById('btn');
const jokesDiv = document.getElementById('jokes');

btn.addEventListener('click', async () => {
  try {
    const response = await axios.get('http://localhost:3000/jokes');

    const jokes = response.data;
    jokesDiv.innerHTML = '';

    jokes.forEach(joke => {
      const div = document.createElement('div');
      div.innerHTML = `
        <h3>${joke.title}</h3>
        <p>${joke.content}</p>
        <hr>
      `;
      jokesDiv.appendChild(div);
    });
  } catch (error) {
    console.error(error);
  }
});
