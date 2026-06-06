import { createInterface, type Interface } from "readline";
import { stdin, stdout } from "process";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
    readline: Interface;
    commands: Record<string, CLICommand>;
    pokeApi: PokeAPI;
    nextLocationsURL?: string;
    prevLocationsURL?: string;
};

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => Promise<void>;
}

export function initState(): State {
    const rl = createInterface( {
        input: stdin,
        output: stdout,
        prompt: "Pokedex > "
    });

    return {
        readline: rl,
        commands: getCommands(),
        pokeApi: new PokeAPI(),
        nextLocationsURL: undefined,
        prevLocationsURL: undefined,
    };
}