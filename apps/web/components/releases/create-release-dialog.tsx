"use client";

import dayjs from "dayjs";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useMutation } from "@apollo/client/react";

import {
  CreateReleaseSchema,
  CreateReleaseFormValues,
} from "@/lib/validations/releases";

import { CREATE_RELEASE } from "@/graphql/mutations";
import { GET_RELEASES } from "@/graphql/queries";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function CreateReleaseForm() {
  const form = useForm<CreateReleaseFormValues>({
    resolver: zodResolver(CreateReleaseSchema),
    defaultValues: {
      name: "",
      date: "",
      additionalInfo: "",
    },
  });

  const [createRelease, { loading }] = useMutation(CREATE_RELEASE, {
    refetchQueries: [GET_RELEASES],
    awaitRefetchQueries: true,
  });

  async function onSubmit(data: CreateReleaseFormValues) {
    try {
      await createRelease({
        variables: {
          input: data,
        },
      });

      toast.success("Release created successfully!");

      form.reset();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create release.",
      );
    }
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <form
          id="form-create-new-release"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Controller
              name="date"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Popover>
                    <PopoverTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          id="date-picker"
                          className="justify-start font-normal"
                        >
                          {field.value
                            ? dayjs(field.value).format("DD-MMM-YY")
                            : "Pick a date"}
                        </Button>
                      }
                    />
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={
                          field.value ? dayjs(field.value).toDate() : undefined
                        }
                        onSelect={(date) =>
                          field.onChange(
                            date ? dayjs(date).format("YYYY-MM-DD") : "",
                          )
                        }
                      />
                    </PopoverContent>
                  </Popover>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                    {...field}
                    id="form-release-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Release Name"
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="additionalInfo"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-release-description"
                      placeholder="Additional information"
                      rows={6}
                      className="min-h-24 resize-none"
                      aria-invalid={fieldState.invalid}
                    />

                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums">
                        {(field.value ?? "").length}/100 characters
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="button"
            variant="outline"
            onClick={() => form.reset()}
            disabled={loading}
          >
            Clear
          </Button>

          <Button
            type="submit"
            form="form-create-new-release"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}

export function CreateNewReleaseDialog() {
  return (
    <Dialog>
      <form>
        <DialogTrigger
          render={<Button variant="outline">Create New Release</Button>}
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Create New Release</DialogTitle>
            <DialogDescription>
              Create a release and start tracking its checklist.
            </DialogDescription>
          </DialogHeader>
          <CreateReleaseForm />
        </DialogContent>
      </form>
    </Dialog>
  );
}
