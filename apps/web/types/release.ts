export type ReleaseStatus = "planned" | "ongoing" | "done";

export interface ReleaseStep {
  id: string;
  label: string;
  completed: boolean;
}

export interface Release {
  id: string;
  name: string;
  date: string;
  status: ReleaseStatus;
  additionalInfo: string | null;
  completedSteps: string[];
  steps: ReleaseStep[];
}