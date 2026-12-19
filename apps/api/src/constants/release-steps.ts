export const RELEASE_STEPS = [
  {
    id: "merge-branches",
    label: "All relevant PRs have been merged",
  },
  {
    id: "update-changelog",
    label: "CHANGELOG.md has been updated",
  },
  {
    id: "run-tests",
    label: "All tests are passing",
  },
  {
    id: "schedule-qa",
    label: "Release in QA is scheduled",
  },
  {
    id: "deploy-demo",
    label: "Deployed in demo",
  },
  {
    id: "test-demo",
    label: "Tested thoroughly in demo",
  },
  {
    id: "deploy-production",
    label: "Deployed in production",
  },
  {
    id: "verify-production",
    label: "Production deployment verified",
  },
] as const;

// helpers

function getStatus(completedSteps: string[]) {
  if (completedSteps.length === 0) {
    return "planned";
  }

  if (completedSteps.length === RELEASE_STEPS.length) {
    return "done";
  }

  return "ongoing";
}

// Reusable functions

export function getReleaseStatus(completedSteps: string[]) {
  return getStatus(completedSteps);
}

export function getReleaseSteps(completedSteps: string[]) {
  return RELEASE_STEPS.map((step) => ({
    ...step,
    completed: completedSteps.includes(step.id),
  }));
}
