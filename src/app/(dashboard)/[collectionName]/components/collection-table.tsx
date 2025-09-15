"use client";

import { useRealtimeCollection } from "@/hooks/use-realtime-collection";
import { ColumnDef } from "@tanstack/react-table";
import { CollectionDataTable } from "./collection-data-table";
import LoaderIcon from "@/components/loader-icon";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import UpdateRecordPanel from "./update-record-panel";
import { useState } from "react";

export default function CollectionTable({
  collectionName,
}: {
  collectionName: string;
}) {
  const { data, loading, error } = useRealtimeCollection<Record<string, any>>(
    collectionName,
    {
      sort: "-created",
    }
  );

  if (loading)
    return (
      <div className="w-full flex justify-center h-[400px] items-center">
        <LoaderIcon />
      </div>
    );
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  const columns = generateColumns(data, collectionName);

  return <CollectionDataTable columns={columns} data={data} />;
}

export function generateColumns<T extends Record<string, any>>(
  data: T[],
  collectionName: string
): ColumnDef<T>[] {
  if (data.length === 0) return [];

  const baseColumns: ColumnDef<T>[] = Object.keys(data[0]).map((key) => ({
    accessorKey: key,
    header: key.charAt(0).toUpperCase() + key.slice(1),
    cell: ({ row }: any) => {
      const value = row.original[key];
      if (typeof value === "object" && value !== null) {
        return JSON.stringify(value);
      }
      if (key === "content" || key === "avatar")
        return String(
          typeof value === "string" ? `${value.slice(0, 25)}...` : value
        );
      return String(value ?? "");
    },
  }));

  // Add an "actions" column
  const actionsColumn: ColumnDef<T> = {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const [updateOpen, setUpdateOpen] = useState(false);
      const record = row.original;

      return (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setUpdateOpen(true)}>
                Update
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:!bg-rose-700">
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <UpdateRecordPanel
            collectionName={collectionName}
            data={record}
            open={updateOpen}
            setOpen={setUpdateOpen}
          />
        </>
      );
    },
  };

  return [...baseColumns, actionsColumn];
}
