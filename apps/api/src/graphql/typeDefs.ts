import { gql } from "graphql-tag";

export const typeDefs = gql`
  enum ReleaseStatus {
    planned
    ongoing
    done
  }

  type Step {
    id: ID!
    label: String!
    completed: Boolean!
  }

  type Release {
    id: ID!
    name: String!
    date: String!
    status: ReleaseStatus!
    additionalInfo: String
    completedSteps: [String!]!
    steps: [Step!]!
    createdAt: String!
    updatedAt: String!
  }

  input CreateReleaseInput {
    name: String!
    date: String!
    additionalInfo: String
  }

  input StepInput {
    stepId: ID!
    completed: Boolean!
  }

  input UpdateReleaseInput {
    name: String
    date: String
    additionalInfo: String
    steps: [StepInput]
  }

  type Query {
    releases: [Release!]!
    release(id: ID!): Release
  }

  type Mutation {
    createRelease(input: CreateReleaseInput!): Release!
    updateRelease(id: ID!, input: UpdateReleaseInput!): Release!
    toggleStep(releaseId: ID!, stepId: ID!): Release!
    deleteRelease(id: ID!): Boolean!
  }
`;
