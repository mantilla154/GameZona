// src/data/gamesDB.js

// Diccionario de videojuegos en memoria
// clave: id único, valor: objeto con datos del juego
const games = {
  1: { id: 1, titulo: 'Cyberpunk 2077', categoria: 'Acción',   precio: 59.99, rating: 4.5, imagen: require('../../assets/cyberfonk.png')    },
  2: { id: 2, titulo: 'FIFA 24',        categoria: 'Deportes', precio: 69.99, rating: 4.8, imagen: require('../../assets/FIFA.png')          },
  3: { id: 3, titulo: 'Elden Ring',     categoria: 'RPG',      precio: 49.99, rating: 4.9, imagen: require('../../assets/elden ring.png')    },
  4: { id: 4, titulo: 'Minecraft',      categoria: 'Todos',    precio: 29.99, rating: 4.7, imagen: require('../../assets/minecratf.png')     },
};

let nextId = 5; // contador para nuevos IDs

/**
 * Devuelve todos los juegos como array
 */
export function getGames() {
  return Object.values(games);
}

/**
 * Agrega un juego nuevo.
 * Devuelve el juego creado.
 */
export function addGame(titulo, categoria, precio, rating, imagen) {
  const id = nextId++;
  games[id] = { id, titulo, categoria, precio: parseFloat(precio), rating: parseFloat(rating), imagen: imagen || null };
  return games[id];
}

/**
 * Elimina un juego por id.
 * Devuelve true si existía, false si no.
 */
export function deleteGame(id) {
  if (!games[id]) return false;
  delete games[id];
  return true;
}