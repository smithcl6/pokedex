import type { State } from "./state.js";
import type { Pokemon } from "./pokeapi.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a Pokemon name");
  }

  const name = args[0];
  const pokemon: Pokemon = await state.pokeAPI.fetchPokemon(name);
  const exp = pokemon.base_experience;
  console.log(`Throwing a Pokeball at ${name}...`);
  let difficulty = 90;  // hard
  if (exp < 250 && exp > 150) difficulty = 50; // medium
  else if (exp <= 150) difficulty = 25;  // easy
  const caught = difficulty > Math.random() * 100;
  if (caught) {
    console.log(`${name} was caught!`);
    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${name} escaped!`);
  }
}