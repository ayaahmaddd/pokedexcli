import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const name = args[0];
  if (!name) {
    console.log("Usage: catch <pokemon_name>");
    return;
  }

  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemon = await state.api.fetchPokemon(name.toLowerCase());
  const baseExp = pokemon.base_experience ?? 100;

  // فرصة الاصطياد: baseExp أعلى => أصعب
  // clamp بين 0.05 و 0.75 عشان يكون منطقي
  let catchChance = 1 - baseExp / 400;
  if (catchChance < 0.05) catchChance = 0.05;
  if (catchChance > 0.75) catchChance = 0.75;

  const roll = Math.random();
  if (roll < catchChance) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}
