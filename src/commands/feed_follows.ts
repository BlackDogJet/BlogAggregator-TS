import { getFeedByUrl } from "../lib/db/queries/feeds";
import { NewFeedFollow, User } from "../lib/db/schema";
import { createFeedFollow, deleteFeedFollowByUser, getFeedFollowsByUser } from "../lib/db/queries/feeds_follows";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <feed_url>`);
  }

  const feedURL = args[0];

  const feed = await getFeedByUrl(feedURL);
  if (!feed) {
    throw Error(`Feed ${feedURL} does not exist`);
  }

  const newFeedFollow: NewFeedFollow = { userId: user.id, feedId: feed.id };

  const feedFollow = await createFeedFollow(newFeedFollow);

  console.log(`Feed follow created:`);
  printFeedFollow(feedFollow.userName, feedFollow.feedName);
}

export async function handlerFollowing(_: string, user: User) {
  const feeds = await getFeedFollowsByUser(user.id);
  if (feeds.length === 0) {
    console.log(`No feed followed by this user.`);
    return;
  }

  console.log(`Feed follows for user %s:`, user.name);
  for (let feed of feeds) {
    console.log("* %s", feed.feedname);
  }
}

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <feed_url>`);
  }

  const feedURL = args[0];

  const feed = await getFeedByUrl(feedURL);
  if (!feed) {
    throw Error(`Feed ${feedURL} does not exist`);
  }

  const result = await deleteFeedFollowByUser(user.id, feed.id);
  if (!result) {
    throw new Error(`Failed to unfollow feed: ${feedURL}`);
  }

  console.log(`%s unfollowed successfully!`, feed.name);
}

export function printFeedFollow(username: string, feedname: string) {
  console.log(`* User:          ${username}`);
  console.log(`* Feed:          ${feedname}`);
}
