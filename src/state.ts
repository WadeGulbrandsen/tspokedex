import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type State = {
  commands: Record<string, CLICommand>,
  readline: Interface,
  pokeAPI: PokeAPI,
  nextLocationsURL?: string,
  prevLocationsURL?: string,
  pokedex: Record<string, Pokemon>,
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  return {
    commands: getCommands(),
    readline: createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "Pokedex > ",
    }),
    pokeAPI: new PokeAPI(),
    pokedex: {},
  };
}