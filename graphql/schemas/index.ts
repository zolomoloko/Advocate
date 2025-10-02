import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Task {
    _id: ID!
    taskName: String!
    description: String
    isDone: Boolean!
    isDeleted: Boolean! # Deleted task-г ялгахын тулд
    priority: Int
    tags: [String!]
    createdAt: String!
    updatedAt: String!
    userId: String!
  }

  type User {
    _id: ID!
    username: String!
    email: String!
  }

  type Query {
    getAllTasks(userId: String!): [Task!]!
    getFinishedTasksLists(userId: String!): [Task!]!
    getUserDoneTasksLists(userId: String!): [Task!]!
  }

  type Mutation {
    # Шинэ task нэмэх
    addTask(
      taskName: String!
      description: String!
      isDone: Boolean = false
      priority: Int!
      tags: [String!]
      userId: String!
    ): Task!

    updateTask(
      _id: ID!
      userId: String!
      taskName: String
      description: String
      priority: Int
      isDone: Boolean
      tags: [String!]
    ): Task!
  }
`;
