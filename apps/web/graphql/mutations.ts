import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Release } from "@/types/release";

type CreateReleaseVariables = {
  input: {
    name: string;
    date: string;
    additionalInfo?: string;
  };
};

export const CREATE_RELEASE: TypedDocumentNode<
  { createRelease: Release },
  CreateReleaseVariables
> = gql`
  mutation CreateRelease($input: CreateReleaseInput!) {
    createRelease(input: $input) {
      id
      name
      date
      status
      additionalInfo
      completedSteps
    }
  }
`;

type UpdateReleaseVariables = {
  updateReleaseId: string;
  input: {
    name?: string;
    date?: string;
    additionalInfo?: string;
    steps?: { stepId: string; completed: boolean }[];
  };
};

export const UPDATE_RELEASE: TypedDocumentNode<
  { updateRelease: Release },
  UpdateReleaseVariables
> = gql`
  mutation UpdateRelease($updateReleaseId: ID!, $input: UpdateReleaseInput!) {
    updateRelease(id: $updateReleaseId, input: $input) {
      id
      name
      date
      additionalInfo
      completedSteps
      steps {
        id
        label
        completed
      }
    }
  }
`;
