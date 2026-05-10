import { readConfig } from "./config";
import { getUserByName } from "./lib/db/queries/users";
import type { CommandHandler, UserCommandHandler } from "./commands/commands";

export function middlewareLoggedInUser(handler: UserCommandHandler): CommandHandler {
  return async (cmdName: string, ...args: string[]): Promise<void> => {
    const config = readConfig();
    if (!config.currentUserName) {
      throw new Error("User not logged in");
    }

    const user = await getUserByName(config.currentUserName);
    if (!user) {
      throw new Error(`User ${config.currentUserName} not found`);
    }

    await handler(cmdName, user, ...args);
  };
}
