import { Request, Response } from "express";
import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import { prisma } from "@/lib/prisma.js";
import {
  getReleaseStatus,
  getReleaseSteps,
} from "@/constants/release-steps.js";

const systemPrompt = `
You are an experienced software release management assistant.

Your task is to analyze release information and provide a concise,
actionable summary of what needs to be done next.

Instructions:
- Identify incomplete checklist items.
- Prioritize tasks in a logical execution order.
- Consider the release date and current status.
- Highlight important risks or missing steps.
- Provide clear, sequential recommendations.
- Do not recommend repeating completed tasks.
- Keep your response under 200 words.
- Use simple, professional language.
- Do not invent information that isn't provided.
`;

async function generateUserPrompt(releaseId: number) {
  const release = await prisma.release.findUnique({
    where: {
      id: releaseId,
    },
  });

  if (!release) {
    throw new Error(`No release with id: ${releaseId} found.`);
  }

  const userPrompt = `
  Analyze the following release:

  Release name: ${release.name}
  Release date: ${release.date}
  Status: ${getReleaseStatus(release.completedSteps)}

  Additional information:
  ${release.additionalInfo ?? "None"}

  Checklist:
  ${getReleaseSteps(release.completedSteps)
    .map(
      (step) => `- ${step.label}: ${step.completed ? "Completed" : "Pending"}`,
    )
    .join("\n")}

  Explain what needs to be done next, in the correct order.
  `;

  return userPrompt;
}

export async function chatRouteHandler(req: Request, res: Response) {
  const { id: releaseId } = req.params;
  const userPrompt = await generateUserPrompt(Number(releaseId));
  const { text } = await generateText({
    model: google("gemini-3.5-flash-lite"),
    instructions: systemPrompt,
    prompt: userPrompt,
  });

  res.json({ userPrompt, response: text });
}
