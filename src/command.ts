import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Gets the next page of locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Gets the previous page of locations",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "Show the pokemon in the named area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Throw a pokeball at the named pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon in your pokedex",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "List the pokemon in your pokedex",
      callback: commandPokedex,
    }
  };
}