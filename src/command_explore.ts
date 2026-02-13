import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  const areaName = args[0];
  if (!areaName) {
    console.log("Usage: explore <area_name>");
    return;
  }

  console.log(`Exploring ${areaName}...`);
  const area = await state.api.fetchLocationArea(areaName);

  console.log("Found Pokemon:");
  for (const encounter of area.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
