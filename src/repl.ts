import { createInterface } from 'node:readline';
import { stdin, stdout } from 'node:process';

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
        if (input) {
            const first = cleanInput(input)[0];
            console.log(`Your command was: ${first}`);
        } 
        rl.prompt();
    });
}