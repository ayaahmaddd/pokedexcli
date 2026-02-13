import { Cache } from "./pokecache.js";

export type NamedAPIResource = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
};

export type Location = {
  id: number;
  name: string;
  names: { name: string; language: NamedAPIResource }[];
  areas: NamedAPIResource[];
};

export type LocationArea = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: NamedAPIResource;
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  types: {
    type: { name: string };
  }[];
};


export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheIntervalMs: number = 60_000) {
    this.cache = new Cache(cacheIntervalMs);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`PokeAPI fetchLocations failed: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as ShallowLocations;
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location/${locationName}`;

    const cached = this.cache.get<Location>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`PokeAPI fetchLocation failed: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as Location;
    this.cache.add(url, data);
    return data;
  }

  async fetchLocationArea(areaName: string): Promise<LocationArea> {
    const url = `${PokeAPI.baseURL}/location-area/${areaName}`;

    const cached = this.cache.get<LocationArea>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`PokeAPI fetchLocationArea failed: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as LocationArea;
    this.cache.add(url, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached) return cached;

    const res = await fetch(url);
    if (!res.ok) throw new Error(`PokeAPI fetchPokemon failed: ${res.status} ${res.statusText}`);

    const data = (await res.json()) as Pokemon;
    this.cache.add(url, data);
    return data;
  }
}
