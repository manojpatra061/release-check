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
