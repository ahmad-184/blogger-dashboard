import CollectionsCards from "./components/collections-card";

export default function Page() {
  return (
    <div className="w-full">
      <h1 className="text-base font-medium text-muted-foreground mb-2">
        Dashboard
      </h1>
      <h2 className="text-3xl font-bold">Collections</h2>
      <div className="mt-5">
        <CollectionsCards />
      </div>
    </div>
  );
}
