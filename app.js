const url = "https://rickandmortyapi.com/api/character/";
const container = document.querySelector(".container");
const details = document.querySelector(".details");
const search = document.getElementById("search");

let personajes = [];

const createCard = (character) => {
    const div = document.createElement('div');
    div.className = 'card';
    const html = `
        <img src="${character.image}" alt="${character.name}">
        <button class="btn" data-id="${character.id}">Ver mas</button>
        <h2>${character.name}</h2>
    `;
    div.innerHTML = html;
    return div;
};

const switchDiv = () => {
    container.classList.toggle('invisible');
    details.classList.toggle('invisible');
};

const getId = (e) => {
    if (e.target.classList.contains('btn')) {
        const id = e.target.getAttribute('data-id');
        fetch(url + id)
            .then(response => response.json())
            .then(character => {
    const html = `
        <img src="${character.image}" alt="${character.name}">
        <h2>${character.name}</h2>
        <p><strong>Status:</strong> ${character.status}</p>
        <p><strong>Species:</strong> ${character.species}</p>
        <p><strong>Gender:</strong> ${character.gender}</p>
        <p><strong>Origin:</strong> ${character.origin.name}</p>
        <p><strong>Location:</strong> ${character.location.name}</p>
    `;
    details.querySelector('div').innerHTML = html;
    switchDiv();
})

    }
};

const page = Math.ceil(Math.random() * 42);

fetch(url + '?page=' + page)
    .then(response => response.json())
    .then(data => {
        personajes = data.results; // <-- guardar personajes
        data.results.forEach(character => {
            container.appendChild(createCard(character));
        });
    });

search.addEventListener("keyup", () => {
    const texto = search.value.toLowerCase();
    container.innerHTML = "";

    personajes
        .filter(character =>
            character.name.toLowerCase().includes(texto)
        )
        .forEach(character => {
            container.appendChild(createCard(character));
        });
});

container.addEventListener('click', getId);
