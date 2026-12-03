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
