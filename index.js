const pokemonListDiv = document.getElementById('pokemon-list');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let prevUrl = null;
let nextUrl = null;

const loadPokemones = async (url) => {

    const pokeResponse = await fetch(url);
    const pokemonesData = await pokeResponse.json();
    const pokemones = pokemonesData.results;
    prevUrl = pokemonesData.previous;
    nextUrl = pokemonesData.next;  

    // Limpiamos el contenedor antes de dibujar la nueva página
    pokemonListDiv.innerHTML = '';

    pokemones.forEach((pokemon) => {
        const splitsId = pokemon.url.split('/');
        const id = splitsId[splitsId.length - 2];

        pokemonListDiv.innerHTML += `
        <div class="bg-white rounded-2xl shadow-md p-4 hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer">
            <img class="w-28 h-28 mx-auto" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/${id}.png" alt="${pokemon.name}">
            <h2 class="mt-3 text-lg font-bold text-center capitalize">${pokemon.name}</h2>
        </div>
        `;
    });

}

// Evento para el botón de página Anterior
prevBtn.addEventListener('click', () => {
    if (prevUrl) {
        loadPokemones(prevUrl);
    }
});

// Evento para el botón de página Siguiente
nextBtn.addEventListener('click', () => {
    if (nextUrl) {
        loadPokemones(nextUrl);
    }
});

// Carga inicial con los primeros 20 Pokémon
loadPokemones('https://pokeapi.co/api/v2/pokemon?limit=20');