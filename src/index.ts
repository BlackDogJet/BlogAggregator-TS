import { handlerAgg } from "./commands/aggregate";
import { handlerReset } from "./commands/reset";
import { handlerBrowse } from "./commands/browse";
import { middlewareLoggedInUser } from "./middleware";
import { handlerAddFeed, handlerFeeds } from "./commands/feeds";
import { handlerLogin, handlerRegister, handlerUsers } from "./commands/users";
import { handlerFollow, handlerFollowing, handlerUnfollow } from "./commands/feed_follows";
import { registerCommand, type CommandsRegistry, runCommand } from "./commands/commands";

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log("usage: cli <command> [args...]");
    process.exit(1);
  }

  const registry: CommandsRegistry = {};

  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "browse", middlewareLoggedInUser(handlerBrowse));
  registerCommand(registry, "follow", middlewareLoggedInUser(handlerFollow));
  registerCommand(registry, "addfeed", middlewareLoggedInUser(handlerAddFeed));
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "unfollow", middlewareLoggedInUser(handlerUnfollow));
  registerCommand(registry, "following", middlewareLoggedInUser(handlerFollowing));

  const cmdName = args[0];
  const cmdArgs = args.slice(1);

  try {
    await runCommand(registry, cmdName, ...cmdArgs);
    process.exit(0);
  } catch (err) {
    if (err instanceof Error) {
      console.error(err.message);
    } else {
      console.error(err);
    }

    process.exit(1);
  }
}

main();
