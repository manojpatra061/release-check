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
