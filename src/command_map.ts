import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  const locations = await state.api.fetchLocations(state.nextLocationsURL ?? undefined);

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const loc of locations.results) {
    console.log(loc.name);
  }
}
