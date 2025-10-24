import {
  CASErrorCode,
  CASErrorMessage,
  CASSuccessCode,
  CASSuccessMessage,
} from "../../enums";
export const todoInput = {
  $id: "todoInput",
  type: "object",
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    goalId: { type: "string", format: "uuid" },
    creatorId: {
      type: "string",
      format: "uuid",
      description: "Current authenticated user will be picked",
    },
    completedById: {
      type: "string",
      format: "uuid",
      description: "Current authenticated user will be picked",
    },
    dueDate: { type: "string", format: "date-time" },
    isDone: { type: "boolean" },
  },
  required: ["title", "goalId"],
};

export const todoExtras = {
  $id: "todoExtras",
  type: "object",
  properties: {
    createdBy: { $ref: "collaborationsOutput#" },
    completedBy: { $ref: "collaborationsOutput#" },
    goal: { $ref: "goalOutput#" },
    ThreeSteps: { type: "null" },
    createdAt: { type: "string", format: "date-time" },
    completedAt: { type: "string", format: "date-time" },
  },
};

export const todoOutput = {
  $id: "todoOutput",
  type: "object",
  allOf: [{ $ref: "base#" }, { $ref: "todoInput#" }, { $ref: "todoExtras#" }],
};

export const createTodoSchema = {
  $id: "createTodoSchema",
  description: "Create new todo",
  body: { $ref: "todoInput#" },
  security: [{ bearerAuth: [] }],
  tags: ["todos"],
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_CREATED },
            message: { example: CASSuccessMessage.DATA_CREATED },
            status: { example: "success" },
            data: { $ref: "todoOutput#" },
          },
        },
      ],
    },
    400: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.MISSING_REQUIRED_FIELD },
            message: { example: CASErrorMessage.MISSING_REQUIRED_FIELD },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const getGoalTodosSchema = {
  $id: "getGoalodosSchema",
  description: "Retrieve all todos of a goal",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "An id of a Goal to retrieve its todos",
      },
    },
    required: ["goalId"],
  },
  tags: ["todos"],
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { type: "array", items: { $ref: "todoOutput#" } },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const getTodoByIDSchema = {
  $id: "getTodoByIDSchema",
  description: "Retrieve a Single Todo by Todo ID",
  tags: ["todos"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      todoId: {
        type: "string",
        format: "uuid",
        description: "An id of a todo to retrieve",
      },
    },
    required: ["todoId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { oneOf: [{ $ref: "todoOutput#" }, { type: "null" }] },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const deleteTodoByIDSchema = {
  $id: "deleteTodoByIDSchema",
  description: "Delete a Single Todo by Todo ID",
  security: [{ bearerAuth: [] }],
  tags: ["todos"],
  params: {
    type: "object",
    properties: {
      todoId: {
        type: "string",
        format: "uuid",
        description: "An id of a todo to delete",
      },
    },
    required: ["todoId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_DELETED },
            message: { example: CASSuccessMessage.DATA_DELETED },
            status: { example: "success" },
            data: { oneOf: [{ $ref: "todoOutput#" }, { type: "null" }] },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};

export const updateTodoByIDSchema = {
  $id: "updateTodoByIDSchema",
  description: "Update details of a Single Todo by Todo ID",
  tags: ["todos"],
  security: [{ bearerAuth: [] }],
  body: { $ref: "todoInput#" },
  params: {
    type: "object",
    properties: {
      todoId: {
        type: "string",
        format: "uuid",
        description: "An id of a todo to update",
      },
    },
    required: ["todoId"],
  },
  response: {
    200: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_UPDATED },
            message: { example: CASSuccessMessage.DATA_UPDATED },
            status: { example: "success" },
            data: { oneOf: [{ $ref: "todoOutput#" }, { type: "null" }] },
          },
        },
      ],
    },
    401: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 401 },
          },
        },
      ],
    },
  },
};
