const url = "https://rickandmortyapi.com/api/character/";
const container = document.querySelector(".container");
const details = document.querySelector(".details");
const backBtn = details.querySelector("button");

const searchButton = document.getElementById("searchButton");
const searchInput = document.getElementById("searchInput");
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
                    <h2>${character.name}</h2>
                    <img src="${character.image}" alt="${character.name}">
                    <h3>Id: ${character.id}</h3>
                    <h3>Status: ${character.status}</h3>
                    <h3>Species: ${character.species}</h3>
                    <h3>Type: ${character.type || 'N/A'}</h3>
                `;
                details.querySelector('div').innerHTML = html;
                switchDiv();
            });
    }
};


const searchCharacter = () => {
    const name = searchInput.value.trim();
    if (name === "") return;

    container.innerHTML = "";

    fetch(url + `/?name=${name}`)
        .then(response => {
            if (!response.ok) throw new Error("No encontrado");
            return response.json();
        })
        .then(data => {
            data.results.forEach(character => {
                container.appendChild(createCard(character));
            });
        })
        .catch(() => {
            container.innerHTML = "<p>No se encontraron personajes</p>";
        });
};


const page = Math.ceil(Math.random() * 42);

fetch(url + '?page=' + page)
    .then(response => response.json())
    .then(data => {
        data.results.forEach(character => {
            container.appendChild(createCard(character));
        });
    });


container.addEventListener('click', getId);
searchButton.addEventListener('click', searchCharacter);
