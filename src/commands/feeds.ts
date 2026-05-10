import { readConfig } from "../config";
import { printFeedFollow } from "./feed_follows";
import { createFeedFollow } from "../lib/db/queries/feeds_follows";
import { createFeed, getFeeds } from "../lib/db/queries/feeds";
import { getUser, getUserByName } from "../lib/db/queries/users";
import { Feed, NewFeed, NewFeedFollow, User } from "../lib/db/schema";

export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 2) {
    throw new Error(`usage: ${cmdName} <name>, <url>`);
  }

  const url = args[1];
  const name = args[0];
  const newFeed: NewFeed = { name: name, url: url, userId: user.id };

  const feed = await createFeed(newFeed);
  if (!feed) {
    throw new Error(`Failed to create feed`);
  }

  const newFeedFollow: NewFeedFollow = { userId: user.id, feedId: feed.id };

  const feedFollow = await createFeedFollow(newFeedFollow);

  printFeedFollow(user.name, feedFollow.feedName);

  console.log("Feed created successfully:");
  printFeed(feed, user);
}

export async function handlerFeeds(_: string) {
  const feeds = await getFeeds();

  for (let feed of feeds) {
    const user = await getUser(feed.userId);
    console.log(`name: ${feed.name} url: ${feed.url} userName: ${user.name}`);
  }
}

function printFeed(feed: Feed, user: User) {
  console.log(`* ID:            ${feed.id}`);
  console.log(`* Created:       ${feed.createdAt}`);
  console.log(`* Updated:       ${feed.updatedAt}`);
  console.log(`* name:          ${feed.name}`);
  console.log(`* URL:           ${feed.url}`);
  console.log(`* User:          ${user.name}`);
}
