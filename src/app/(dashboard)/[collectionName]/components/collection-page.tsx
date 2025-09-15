"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useRealtimeCollection } from "@/hooks/use-realtime-collection";
import { SlashIcon } from "lucide-react";
import Link from "next/link";
import CollectionTable from "./collection-table";
import { collections } from "@/lib/constants";
import CreateNewRecordBtn from "./create-new-record-btn";

type Props = {
  collectionName: string;
};

export default function CollectionPage({ collectionName }: Props) {
  const collection = collections.find((e) => e.name === collectionName);

  return (
    <div>
      <div className="w-full flex items-center justify-between gap-10 flex-wrap">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <Link
                href={`/`}
                className="hover:text-foreground transition-colors"
              >
                Collections
              </Link>
            </BreadcrumbItem>
            <BreadcrumbSeparator>
              <SlashIcon />
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="capitalize">
                {collectionName}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <CreateNewRecordBtn collectionName={collectionName} />
      </div>
      <h1 className="font-bold text-3xl capitalize mt-5">
        {collectionName} collection
      </h1>
      <p className="text-muted-foreground text-sm">ID: {collection?.id}</p>
      <div className="mt-10 w-full">
        <CollectionTable collectionName={collectionName} />
      </div>
    </div>
  );
}
