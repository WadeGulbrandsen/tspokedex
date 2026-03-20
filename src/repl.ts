import { createInterface } from "node:readline";
import { getCommands } from "./command.js";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > ",
});

const commands = getCommands();

export function cleanInput(input: string): string[] {
  return input.toLowerCase().split(" ").filter((value) => { return value !== ""; });
}

export function startREPL(): void {
  rl.prompt();
  rl.on("line", (line) => {
    const input = cleanInput(line);
    if (input.length) {
      const [command, ...args] = input;
      const fn = commands[command];
      if (!fn) {
        console.log("Unknown command");
      } else {
        fn.callback(commands);
      }
    }
    rl.prompt();
  });
}