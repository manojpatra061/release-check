import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Release } from "@/types/release";

export const GET_RELEASES: TypedDocumentNode<
  { releases: Release[] },
  Record<string, never>
> = gql`
  query {
    releases {
      id
      name
      date
      status
      completedSteps
    }
  }
`;

export const GET_RELEASE: TypedDocumentNode<
  { release: Release | null },
  {
    id: string;
  }
> = gql`
  query GetRelease($id: ID!) {
    release(id: $id) {
      id
      name
      date
      status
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
