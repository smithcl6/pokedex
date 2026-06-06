import { State } from './state.js';

export function cleanInput(input: string): string[] {
    return input.toLocaleLowerCase().trim().split(/\s+/);
}

export function startREPL(state: State): void {
    state.readline.prompt();
    
    state.readline.on("line", (input: string) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length === 0) {
            state.readline.prompt();
            return;
        }
        const commandName = cleanedInput[0];
        const command = state.commands[commandName];

        if (!command) {
            console.log(`Unknown command: "${commandName}". Type "help" for a list of commands.`);
            state.readline.prompt();
            return;
        }
        try {
            command.callback(state);
        } catch (e) {
            console.log(e);
        }
        
        state.readline.prompt();
    });
}