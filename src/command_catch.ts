import { State } from "./state.js";

export async function commandCatch(state: State, pokemonName: string) {
  if (!pokemonName) {
    throw new Error("You must provide a pokemon name");
  }
  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
  console.log(`Throwing a Pokeball at ${pokemon.name}...`);
  const random = Math.floor(Math.random() * pokemon.base_experience);
  if (random > 40) {
    console.log(`${pokemon.name} escaped!`);
    return;
  }
  console.log(`${pokemon.name} was caught!`);
  console.log("You may now inspect it with the inspect command.");
  state.pokedex[pokemon.name] = pokemon;
}