import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Collection } from "@/lib/types";
import { PlusIcon } from "lucide-react";
import Link from "next/link";

type Props = {
  data: Collection;
};

export default function CollectionCard({ data }: Props) {
  return (
    <Card className="w-xs hover:bg-card/70 transition-all">
      <CardHeader>
        <div className="w-full flex items-center justify-between">
          <CardTitle className="select-none">{data.name}</CardTitle>
          <Link href={`/${data.name}?create-new=true`}>
            <div className="border border-neutral-600 rounded-full p-2 hover:bg-neutral-800 flex items-center justify-center">
              <PlusIcon size={15} />
            </div>
          </Link>
        </div>
      </CardHeader>
    </Card>
  );
}
