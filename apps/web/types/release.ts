export type ReleaseStatus = "planned" | "ongoing" | "done";

export interface Release {
  id: string;
  name: string;
  date: string;
  status: ReleaseStatus;
  completedSteps: string[];
}
