import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.toLowerCase().split(" ").filter((value) => { return value !== ""; });
}

export async function startREPL(state: State) {
  state.readline.prompt();
  state.readline.on("line", async (line) => {
    const input = cleanInput(line);
    if (input.length) {
      const [command, ...args] = input;
      const fn = state.commands[command];
      if (!fn) {
        console.log("Unknown command");
      } else {
        try {
          await fn.callback(state, ...args);
        } catch (err) {
          console.error(`Error running ${command}: ${err instanceof Error ? err.message : err}`);
        }
      }
    }
    state.readline.prompt();
  });
}