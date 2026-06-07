import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
    if (args.length !== 1) throw new Error("you must provide a Pokemon name");
    
    const name = args[0];
    const pokemon: Pokemon = state.pokedex[name];

    if (pokemon) {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log("Stats:");
        for (const stats of pokemon.stats) {
            console.log(`  -${stats.stat.name}: ${stats.base_stat}`);
        }
        console.log("Types:");
        for (const types of pokemon.types) {
            console.log(`  - : ${types.type.name}`);
        }
    } else {
        console.log("you have not caught that pokemon");
    }
}