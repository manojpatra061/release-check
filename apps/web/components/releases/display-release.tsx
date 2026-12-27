"use client";

import { useMutation, useQuery } from "@apollo/client/react";

import { GET_RELEASE } from "@/graphql/queries";
import { UPDATE_RELEASE } from "@/graphql/mutations";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldGroup, FieldLabel, FieldSet } from "../ui/field";
import { toast } from "../ui/toast";
import { Input } from "../ui/input";
import {
  UpdateReleaseFormValues,
  UpdateReleaseSchema,
} from "@/lib/validations/releases";
import { zodResolver } from "@hookform/resolvers/zod";
import dayjs from "dayjs";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverTrigger } from "../ui/popover";
import { PopoverContent } from "../ui/popover";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { useEffect } from "react";
import { Spinner } from "../ui/spinner";
import { Badge } from "../ui/badge";
import { CreateAiAnalyzeDialog } from "./create-ai-analyze-dialog";

export function DisplayRelease({ id }: { id: string }) {
  const { data, loading, error } = useQuery(GET_RELEASE, {
    variables: { id },
  });

  const [
    updateRelease,
    { data: updateReleaseData, loading: updateReleaseLoading },
  ] = useMutation(UPDATE_RELEASE);

  const form = useForm<UpdateReleaseFormValues>({
    resolver: zodResolver(UpdateReleaseSchema),
  });

  useEffect(() => {
    if (data?.release) {
      const release = data.release;
      form.reset({
        name: release?.name,
        date: release?.date,
        additionalInfo: release?.additionalInfo || "",
        steps: release && release.steps ? parseSetps(release.steps) : [],
      });
    }
  }, [form, data]);

  const release = data?.release;

  if (loading) {
    return (
      <Badge>
        <Spinner data-icon="inline-start" />
        Fetching
      </Badge>
    );
  }

  if (error) {
    return <p className="p-8 text-destructive">{error.message}</p>;
  }

  if (!release) {
    return <p className="p-8">Release not found.</p>;
  }

  // dummyRelease value
  // const dummyRelease = {
  //   name: "dummy release",
  //   date: dayjs().format("MMMM D, YYYY"),
  //   additionalInfo:
  //     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis quod quisquam ad distinctio fugiat est voluptates nesciunt iure quae optio, dolore quidem obcaecati placeat laborum! Odio omnis eum ratione necessitatibus?",
  //   steps: [
  //     {
  //       id: "merge-branches",
  //       label: "All relevant PRs have been merged",
  //       completed: true,
  //     },
  //     {
  //       id: "update-changelog",
  //       label: "CHANGELOG.md has been updated",
  //       completed: false,
  //     },
  //     {
  //       id: "run-tests",
  //       label: "All tests are passing",
  //       completed: true,
  //     },
  //     {
  //       id: "schedule-qa",
  //       label: "Release in QA is scheduled",
  //       completed: false,
  //     },
  //     {
  //       id: "deploy-demo",
  //       label: "Deployed in demo",
  //       completed: false,
  //     },
  //     {
  //       id: "test-demo",
  //       label: "Tested thoroughly in demo",
  //       completed: false,
  //     },
  //     {
  //       id: "deploy-production",
  //       label: "Deployed in production",
  //       completed: false,
  //     },
  //     {
  //       id: "verify-production",
  //       label: "Production deployment verified",
  //       completed: true,
  //     },
  //   ],
  // };

  async function onSubmit(data: UpdateReleaseFormValues) {
    try {
      toast.add({
        type: "info",
        description: "Release is being updated.",
      });

      data.date = dayjs(data.date).toISOString();
      await updateRelease({
        variables: {
          updateReleaseId: id,
          input: data,
        },
      });

      toast.add({
        type: "success",
        description: "Release updated successfully!",
      });
    } catch (error) {
      console.error(error);
      toast.add({
        type: "error",
        description: "Failed to update release.",
      });
    }
  }
  return (
    <>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <section className="flex flex-row justify-between">
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} className="font-bold">
                  Release name
                </FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Release name"
                  autoComplete="off"
                />
              </Field>
            )}
          />
          <Controller
            name="date"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="font-bold">Date</FieldLabel>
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
                          ? dayjs(field.value).format("MMMM D, YYYY")
                          : "Pick a date"}
                      </Button>
                    }
                  />
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={
                        field.value
                          ? dayjs(field.value).toDate()
                          : dayjs().toDate()
                      }
                      onSelect={(date) =>
                        field.onChange(
                          date ? dayjs(date).format("MMMM D, YYYY") : "",
                        )
                      }
                    />
                  </PopoverContent>
                </Popover>
              </Field>
            )}
          />
        </section>
        <section>
          <Controller
            name="steps"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <FieldSet>
                  <FieldGroup data-slot="checkbox-group">
                    {release.steps.map((step) => (
                      <Field
                        key={step.id}
                        orientation="horizontal"
                        data-invalid={fieldState.invalid}
                      >
                        <Checkbox
                          id={`form-rhf-checkbox-${step.id}`}
                          name={field.name}
                          aria-invalid={fieldState.invalid}
                          checked={
                            field.value?.find((s) => s.stepId === step.id)
                              ?.completed ?? false
                          }
                          onCheckedChange={(checked) => {
                            const stepId = step.id;
                            const updatedSteps = field.value?.map((step) =>
                              step.stepId === stepId
                                ? { ...step, completed: checked }
                                : step,
                            );
                            field.onChange(updatedSteps);
                          }}
                        />
                        <FieldLabel
                          htmlFor={`form-rhf-checkbox-${step.id}`}
                          className="font-normal"
                        >
                          {step.label}
                        </FieldLabel>
                      </Field>
                    ))}
                  </FieldGroup>
                </FieldSet>
              );
            }}
          />
        </section>
        <section>
          <Controller
            name="additionalInfo"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name} className="font-bold">
                  Additional Information
                </FieldLabel>

                <Textarea
                  {...field}
                  className="min-h-10"
                  id={field.name}
                  placeholder="Type your message here."
                />
              </Field>
            )}
          />
        </section>
        <Button type="submit" disabled={updateReleaseLoading}>
          {updateReleaseLoading ? "updating..." : "Update Release"}
        </Button>
      </form>
      <CreateAiAnalyzeDialog releaseId={id} />
    </>
  );
}

function parseSetps(
  steps: { id: string; completed: boolean }[],
): { stepId: string; completed: boolean }[] {
  const result: { stepId: string; completed: boolean }[] = [];
  for (let i = 0; i < steps.length; i++) {
    const { id, completed } = steps[i];
    result.push({ stepId: id, completed });
  }
  return result;
}
