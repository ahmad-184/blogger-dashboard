import collectionsConfig from "./pocketbase-config.json";
import { Collection } from "./types";

export const collections: Collection[] = collectionsConfig.map((c) => ({
  id: c.id,
  name: c.name,
  type: c.type,
}));
