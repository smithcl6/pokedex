import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';
import { getCommands } from './commands.js';

export function cleanInput(input: string): string[] {
    return input.toLocaleLowerCase().trim().split(/\s+/);
}

export function startREPL(): void {
    const rl = createInterface( {
        input: stdin,
        output: stdout,
        prompt: "Pokedex > "
    });

    rl.prompt();
    
    rl.on("line", (input: string) => {
        const cleanedInput = cleanInput(input);
        if (cleanedInput.length === 0) {
            rl.prompt();
            return;
        }
        const commandName = cleanedInput[0];
        const commands = getCommands();
        const command = commands[commandName];

        if (!command) {
            console.log(`Unknown command: "${commandName}". Type "help" for a list of commands.`);
            rl.prompt();
            return;
        }
        try {
            command.callback(commands);
        } catch (e) {
            console.log(e);
        }
        
        rl.prompt();
    });
}