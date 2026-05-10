import { setUser, readConfig } from "../config";
import { createUser, getUsers, getUserByName } from "../lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }

  const name = args[0];

  const checkUser = await getUserByName(name);
  if (!checkUser) {
    throw Error(`user ${name} does not exist`);
  }

  setUser(name);
  console.log(`Login for ${name} successful`);
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }

  const name = args[0];

  const checkUser = await getUserByName(name);
  if (checkUser) {
    throw Error("already exists");
  }

  const user = await createUser(name);
  setUser(user.name);

  console.log(`User ${name} created successfully`);
  console.log("User data:", user);
}

export async function handlerUsers(_: string) {
  const config = readConfig();
  const users = await getUsers();

  for (let user of users) {
    if (user.name === config.currentUserName) {
      console.log(`${user.name} (current)`);
    } else {
      console.log(user.name);
    }
  }
}
