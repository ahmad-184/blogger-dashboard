import { collections } from "@/lib/constants";
import { notFound } from "next/navigation";
import CollectionPage from "./components/collection-page";

type Props = {
  params: Promise<{ collectionName: string }>;
};

export default async function Page(props: Props) {
  const { collectionName } = await props.params;

  if (!collections.some((item) => item.name === collectionName))
    return notFound();

  return (
    <div className="px-2">
      <CollectionPage collectionName={collectionName} />
    </div>
  );
}
