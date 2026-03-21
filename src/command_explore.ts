import { State } from "./state.js";

export async function commandExplore(state: State, locationName: string) {
  console.log(`Exploring ${locationName}`);
  const location = await state.pokeAPI.fetchLocation(locationName);
  const encounters = location.pokemon_encounters;
  if (!encounters.length) {
    console.log("No Pokemon found");
    return
  }
  console.log("Found Pokemon:");
  for (const pokemonEncounter of encounters) {
    console.log(` - ${pokemonEncounter.pokemon.name}`);
  }
}
