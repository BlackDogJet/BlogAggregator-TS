import { XMLParser } from "fast-xml-parser";

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string) {
  const response = await fetch(feedURL, { headers: { "User-Agent": "gator" } });
  if (!response.ok) {
    throw new Error(`Unable to Fetch Data, Please check URL or Network connectivity!`);
  }

  const data = await response.text();
  const xmlParser = new XMLParser({ processEntities: false });
  const parsed = xmlParser.parse(data);

  const channel = parsed.rss?.channel;
  if (!channel) {
    throw new Error("Channel is missing");
  }

  const title = channel?.title;
  if (!title) {
    throw new Error("Title is missing");
  }

  const link = channel?.link;
  if (!link) {
    throw new Error("Link is missing");
  }

  const description = channel?.description;
  if (!description) {
    throw new Error("Description is missing");
  }

  let rawItems;
  if (Array.isArray(channel.item)) {
    rawItems = channel.item;
  } else if (channel.item) {
    rawItems = [channel.item];
  } else {
    rawItems = [];
  }

  const items: RSSItem[] = [];
  for (const raw of rawItems) {
    if (!raw.title || !raw.link || !raw.description || !raw.pubDate) {
      continue;
    }

    items.push({
      title: raw.title,
      link: raw.link,
      description: raw.description,
      pubDate: raw.pubDate,
    });
  }

  return {
    channel: {
      title,
      link,
      description,
      item: items,
    },
  };
}
