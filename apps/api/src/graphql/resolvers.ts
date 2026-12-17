import { GraphQLError } from "graphql";
import { prisma } from "../lib/prisma.js";
import { RELEASE_STEPS } from "../constants/release-steps.js";
import { CreateReleaseSchema } from "@/schemas/release.schema.js";
import { Prisma } from "@/generated/prisma/client.js";

function getStatus(completedSteps: string[]) {
  if (completedSteps.length === 0) {
    return "planned";
  }

  if (completedSteps.length === RELEASE_STEPS.length) {
    return "done";
  }

  return "ongoing";
}

export const resolvers = {
  Query: {
    releases: () => {
      return prisma.release.findMany({
        orderBy: {
          date: "asc",
        },
      });
    },

    release: (_: unknown, { id }: { id: string }) => {
      return prisma.release.findUnique({
        where: {
          id: Number(id),
        },
      });
    },
  },

  Mutation: {
    createRelease: (
      _: unknown,
      {
        input,
      }: {
        input: {
          name: string;
          date: string;
          additionalInfo?: string;
        };
      },
    ) => {
      const validatedInput = CreateReleaseSchema.parse(input);
      return prisma.release.create({
        data: {
          ...validatedInput,
          date: new Date(validatedInput.date).toISOString(),
        },
      });
    },

    updateRelease: (
      _: unknown,
      {
        id,
        input,
      }: {
        id: string;
        input: {
          name?: string;
          date?: string;
          additionalInfo?: string | null;
          steps?: { stepId: string; completed: boolean }[];
        };
      },
    ) => {
      // parse fn
      const parseSteps = (
        steps: Exclude<(typeof input)["steps"], undefined>,
      ): string[] => {
        const res: string[] = [];
        for (let i = 0; i < steps.length; i++) {
          if (steps[i].completed) {
            res.push(steps[i].stepId);
          }
        }
        return res;
      };

      const completedSteps: string[] = input.steps
        ? parseSteps(input.steps)
        : [];

      const data: Prisma.ReleaseUpdateInput = {};

      if (input.name) data.name = input.name;
      if (input.additionalInfo) data.additionalInfo = input.additionalInfo;
      if (input.date) data.date = new Date(input.date).toISOString();
      if (completedSteps.length > 0) data.completedSteps = completedSteps;
      return prisma.release.update({
        where: {
          id: Number(id),
        },
        data,
      });
    },

    toggleStep: async (
      _: unknown,
      {
        releaseId,
        stepId,
      }: {
        releaseId: string;
        stepId: string;
      },
    ) => {
      const stepExists = RELEASE_STEPS.some((step) => step.id === stepId);

      if (!stepExists) {
        throw new GraphQLError("Invalid release step");
      }

      const release = await prisma.release.findUnique({
        where: {
          id: Number(releaseId),
        },
      });

      if (!release) {
        throw new GraphQLError("Release not found");
      }

      const completedSteps = release.completedSteps.includes(stepId)
        ? release.completedSteps.filter((id) => id !== stepId)
        : [...release.completedSteps, stepId];

      return prisma.release.update({
        where: {
          id: release.id,
        },
        data: {
          completedSteps,
        },
      });
    },

    deleteRelease: async (_: unknown, { id }: { id: string }) => {
      try {
        await prisma.release.delete({
          where: {
            id: Number(id),
          },
        });

        return true;
      } catch {
        return false;
      }
    },
  },

  Release: {
    status: (release: { completedSteps: string[] }) => {
      return getStatus(release.completedSteps);
    },

    steps: (release: { completedSteps: string[] }) => {
      return RELEASE_STEPS.map((step) => ({
        ...step,
        completed: release.completedSteps.includes(step.id),
      }));
    },

    // todo: create dates resolveds for Date fields in prisma schema. task: convert Date to isostring
  },
};
