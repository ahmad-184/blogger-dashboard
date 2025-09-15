"use client";

import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

import pocketbaseConfig from "@/lib/pocketbase-config.json";

type FieldConfig = {
  id: string;
  name: string;
  type: string;
  required?: boolean;
  hidden?: boolean;
  system?: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  maxSelect?: number;
  mimeTypes?: string[];
};

type CollectionConfig = {
  id: string;
  name: string;
  fields: FieldConfig[];
};

type DynamicCollectionFormProps = {
  collectionName: string;
  defaultValues?: Record<string, any>;
  onSubmit: (data: Record<string, any>) => void | Promise<void>;
  formName?: string;
};

export default function DynamicCollectionForm({
  collectionName,
  defaultValues = {},
  onSubmit,
  formName,
}: DynamicCollectionFormProps) {
  const allCollections = pocketbaseConfig as unknown as CollectionConfig[];
  const collection = useMemo(
    () => allCollections.find((c) => c.name === collectionName),
    [allCollections, collectionName]
  );

  if (!collection) {
    return <div>Collection "{collectionName}" not found.</div>;
  }

  const fields = collection.fields.filter((e) => e.type !== "autodate");

  const schema = useMemo(() => buildZodSchemaFromFields(fields), [fields]);
  type SchemaType = z.infer<typeof schema>;

  const form = useForm<SchemaType>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues as any,
  });

  async function handleFormSubmit(values: SchemaType) {
    console.log(values);
    const processed = { ...values };
    for (const f of fields) {
      if (f.type === "file") {
        const raw = (values as any)[f.name];
        if (raw instanceof FileList) {
          processed[f.name] = Array.from(raw);
        }
      }
    }
    await onSubmit(processed);
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="w-full flex gap-4 flex-col"
        id={formName}
      >
        {fields.map((f) => {
          const label = f.name.charAt(0).toUpperCase() + f.name.slice(1);

          return (
            <FormField
              key={f.id}
              control={form.control}
              name={f.name as any}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{label}</FormLabel>
                  <FormControl>
                    {(() => {
                      switch (f.type) {
                        case "text":
                        case "email":
                        case "password":
                          return (
                            <Input
                              type={
                                f.type === "password"
                                  ? "password"
                                  : f.type === "email"
                                  ? "email"
                                  : "text"
                              }
                              {...field}
                              value={field.value as string | undefined}
                            />
                          );
                        case "editor":
                          return (
                            <Textarea
                              rows={5}
                              {...field}
                              value={field.value as string | undefined}
                            />
                          );
                        case "bool":
                          return (
                            <Checkbox
                              checked={!!field.value}
                              onCheckedChange={(v) => field.onChange(!!v)}
                            />
                          );
                        case "file":
                          return (
                            <input
                              type="file"
                              multiple={(f.maxSelect ?? 1) > 1}
                              accept={f.mimeTypes?.join(",")}
                              onChange={(e) => field.onChange(e.target.files)}
                            />
                          );
                        case "relation":
                          return (
                            <Input
                              placeholder="Relation ID(s)"
                              {...field}
                              value={field.value as string | undefined}
                            />
                          );
                        case "autodate":
                          return (
                            <Input
                              disabled
                              value={defaultValues?.[f.name] ?? ""}
                              readOnly
                            />
                          );
                        default:
                          return (
                            <Input
                              {...field}
                              value={field.value as string | undefined}
                            />
                          );
                      }
                    })()}
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
          );
        })}
      </form>
    </Form>
  );
}

function buildZodSchemaFromFields(fields: FieldConfig[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const f of fields) {
    switch (f.type) {
      case "text":
      case "editor": {
        let schema = z.string();
        if (f.min) schema = schema.min(f.min, `Min ${f.min} characters`);
        if (f.max) schema = schema.max(f.max, `Max ${f.max} characters`);
        if (f.pattern)
          schema = schema.regex(new RegExp(f.pattern), "Invalid format");
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }

      case "email": {
        let schema = z.string().email("Invalid email");
        if (f.min) schema = schema.min(f.min);
        if (f.max) schema = schema.max(f.max);
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }

      case "password": {
        let schema = z.string();
        if (f.min) schema = schema.min(f.min, `Min ${f.min} characters`);
        if (f.max) schema = schema.max(f.max, `Max ${f.max} characters`);
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }

      case "bool": {
        const schema = z.boolean();
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }

      case "file": {
        const schema = z.any(); // FileList
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }

      case "relation": {
        const schema =
          (f.maxSelect ?? 1) > 1 ? z.array(z.string()) : z.string();
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }

      case "autodate": {
        const schema = z.string();
        shape[f.name] = schema.optional();
        break;
      }

      default: {
        const schema = z.any();
        shape[f.name] = f.required ? schema : schema.optional();
        break;
      }
    }
  }

  return z.object(shape);
}
