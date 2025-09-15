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

type Props = {
  collectionName: string;
};

export default function CreateNewRecordBtn({ collectionName }: Props) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={"default"}>New Record</Button>
      </SheetTrigger>
      <SheetContent className="!w-[500px] !max-w-[600px]">
        <SheetHeader>
          <SheetTitle>New {collectionName} record</SheetTitle>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4 overflow-auto pb-10">
          <DynamicCollectionForm
            collectionName={collectionName}
            onSubmit={(e) => console.log(e)}
            defaultValues={{}}
            formName="create-new-record-form"
          />
        </div>
        <SheetFooter className="flex-row-reverse">
          <Button
            type="submit"
            form={"create-new-record-form"}
            className="flex-1"
          >
            Create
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
