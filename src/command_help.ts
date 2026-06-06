import { State } from "./state.js";

export function commandHelp(state: State): void {
    console.log("\nWelcome to the Pokedex!\nUsage:\n");
    const commands = state.commands;
    for (const command of Object.values(commands)) {
        console.log(`${command.name}: ${command.description}`);
    }
    console.log();
}