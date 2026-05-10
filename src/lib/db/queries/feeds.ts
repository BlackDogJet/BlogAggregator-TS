import { eq, sql } from "drizzle-orm";

import { db } from "..";
import { feeds, NewFeed } from "../schema";

export async function createFeed(feed: NewFeed) {
  const [result] = await db.insert(feeds).values(feed).returning();
  return result;
}

export async function getFeeds() {
  const result = await db.select().from(feeds);
  return result;
}

export async function getFeed(feedId: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.id, feedId));
  return result;
}

export async function getFeedByUser(userId: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.userId, userId));
  return result;
}

export async function getFeedByUrl(url: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
  return result;
}

export async function deleteFeeds() {
  await db.delete(feeds);
}

export async function markFeedFetched(feedId: string) {
  const [result] = await db
    .update(feeds)
    .set({
      lastFetchedAt: new Date(),
    })
    .where(eq(feeds.id, feedId))
    .returning();
  return result;
}

export async function getNextFeedToFetch() {
  const [result] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} asc nulls first`)
    .limit(1);
  return result;
}
