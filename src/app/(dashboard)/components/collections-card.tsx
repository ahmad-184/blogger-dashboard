import { collections } from "@/lib/constants";
import CollectionCard from "./collection-card";
import Link from "next/link";

export default function CollectionsCards() {
  return (
    <div className="flex flex-row flex-wrap gap-5">
      {collections.map((item) => (
        <Link
          key={item.id + Math.random() * Math.random()}
          href={`/${item.name}`}
        >
          <CollectionCard data={item} />
        </Link>
      ))}
    </div>
  );
}
