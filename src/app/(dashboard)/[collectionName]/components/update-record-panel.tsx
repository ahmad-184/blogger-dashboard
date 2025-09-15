import DynamicCollectionForm from "@/components/form/dynamic-collection-form";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import React, { useState } from "react";

type Props = {
  collectionName: string;
  data: any;
  open: boolean;
  setOpen: (e: boolean) => void;
};

export default function UpdateRecordPanel({
  collectionName,
  data,
  open,
  setOpen,
}: Props) {
  console.log(data);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="!w-[500px] !max-w-[600px]">
        <SheetHeader>
          <SheetTitle>Edit {collectionName} record</SheetTitle>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4 overflow-auto pb-10">
          <DynamicCollectionForm
            collectionName={collectionName}
            onSubmit={(e) => console.log(e)}
            defaultValues={{ ...data }}
            formName="update-record-form"
          />
        </div>
        <SheetFooter className="flex-row-reverse">
          <Button type="submit" form={"update-record-form"} className="flex-1">
            Update
          </Button>
          <SheetClose asChild>
            <Button className="flex-1" variant="outline">
              Cancel
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
