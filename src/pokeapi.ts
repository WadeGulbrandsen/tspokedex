import { Cache } from "./pokecache.js";

const cacheTimeout = 300_000; // 300 seconds = 5 minutes

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(cacheTimeout);
  }

  async #fetchWithCache<T>(url: string): Promise<T> {
    const cached = this.#cache.get<T>(url);
    if (cached) {
      console.log(`Retrieved ${url} from cache`);
      return cached;
    }
    console.log(`Fetching: ${url}`);
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const val = await response.json();
    this.#cache.add(url, val);
    return val;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area/?offset=0&limit=20`;
    return this.#fetchWithCache(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}/`
    return this.#fetchWithCache(url);
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}/`
    return this.#fetchWithCache(url);
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
};

export type NamedAPIResource = {
  name: string;
  url: string;
}

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: PokemonEncounter[];
};

export type PokemonEncounter = {
  pokemon: NamedAPIResource;
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: PokemonType[];
};

export type PokemonStat = {
  stat: NamedAPIResource;
  effort: number;
  base_stat: number;
};

export type PokemonType = {
  slot: number;
  type: NamedAPIResource;
};