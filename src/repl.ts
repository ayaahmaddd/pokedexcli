import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const cleaned = input.toLowerCase().trim();
  if (cleaned === "") return [];
  return cleaned.split(/\s+/);
}

export function startREPL(state: State): void {
  state.rl.prompt();

  state.rl.on("line", async (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);
    const command = state.commands[commandName];

    if (!command) {
      console.log("Unknown command");
      state.rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.log(err);
    }

    state.rl.prompt();
  });
}
