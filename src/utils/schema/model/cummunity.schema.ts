import {
  CASSuccessCode,
  CASSuccessMessage,
  CASErrorCode,
  CASErrorMessage,
} from "../../enums";

export const collaborationsInput = {
  $id: "collaborationsInput",
  type: "object",
  description:
    "Defines the input structure for creating or updating a collaboration",
  properties: {
    goalId: { type: "string", format: "uuid" },
    userId: { type: "string", format: "uuid" },
    role: { $ref: "Role#" },
  },
  required: ["goalId", "userId"],
};

export const collaborationsOutput = {
  $id: "collaborationsOutput",
  type: "object",
  description:
    "Defines the output structure for a collaboration, including additional metadata",
  allOf: [
    { $ref: "base#" },
    { $ref: "collaborationsInput#" },
    { $ref: "timestamps#" },
  ],
  properties: {
    user: {
      oneOf: [{ $ref: "userOutput#" }, { type: "null" }],
    },
    goal: { oneOf: [{ $ref: "goalOutput#" }, { type: "null" }] },
    Milestone: { oneOf: [{ type: "null" }] },
    completedSteps: { oneOf: [{ type: "null" }] },
    createdSteps: { oneOf: [{ type: "null" }] },
    completedTodo: { oneOf: [{ type: "null" }] },
    createdTodo: { oneOf: [{ type: "null" }] },
  },
};

export const newCollaborationsSchema = {
  $id: "newCollaborationsSchema",
  tags: ["community"],
  description: "Schema for creating a new collaboration",
  security: [{ bearerAuth: [] }],
  body: { $ref: "collaborationsInput#" },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_CREATED },
            message: { example: CASSuccessMessage.DATA_CREATED },
            status: { example: "success" },
            data: { $ref: "collaborationsOutput#" },
          },
        },
      ],
    },
    400: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.DUPLICATE_FIELD },
            message: { example: CASErrorMessage.DUPLICATE_FIELD },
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

export const getCollaborationByIdSchema = {
  $id: "getCollaborationsSchema",
  tags: ["community"],
  security: [{ bearerAuth: [] }],
  description: "Schema for fetching a collaboration by its ID",
  params: {
    type: "object",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description: "ID of the collaboration to fetch",
      },
    },
    required: ["id"],
  },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_CREATED },
            message: { example: CASSuccessMessage.DATA_CREATED },
            status: { example: "success" },
            data: { $ref: "collaborationsOutput#" },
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

export const updateCollaborationByIdSchema = {
  $id: "updateCollaborationByIdSchema",
  tags: ["community"],
  security: [{ bearerAuth: [] }],
  description: "Schema for updating a collaboration by its ID",
  params: {
    type: "object",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description: "ID of the collaboration to update",
      },
    },
    required: ["id"],
  },
  body: {
    type: "object",
    properties: {
      role: { $ref: "Role#" },
    },
    required: ["role"],
  },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_UPDATED },
            message: { example: CASSuccessMessage.DATA_UPDATED },
            status: { example: "success" },
            data: { $ref: "collaborationsOutput#" },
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

export const deleteCollaborationByIdSchema = {
  $id: "deleteCollaborationByIdSchema",
  tags: ["community"],
  security: [{ bearerAuth: [] }],
  description: "Schema for deleting a collaboration by its ID",
  params: {
    type: "object",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description: "ID of the collaboration to delete",
      },
    },
    required: ["id"],
  },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_DELETED },
            message: { example: CASSuccessMessage.DATA_DELETED },
            status: { example: "success" },
            data: { $ref: "collaborationsOutput#" },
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

export const getCollaborationsByGoalIDSchema = {
  $id: "getCollaborationsByGoalIDSchema",
  tags: ["community"],
  security: [{ bearerAuth: [] }],
  description: "Schema for fetching collaborations by a goal ID",
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "ID of the goal to fetch it collaborations",
      },
    },
    required: ["goalId"],
  },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { type: "array", items: { $ref: "collaborationsOutput#" } },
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

export const getCollaborationsByUserIDSchema = {
  $id: "getCollaborationsByUserIDSchema",
  security: [{ bearerAuth: [] }],
  tags: ["community"],
  description: "Schema for fetching collaborations by a user ID",
  params: {
    type: "object",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
        description: "ID of the user to fetch it collaborations",
      },
    },
    required: ["userId"],
  },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { type: "array", items: { $ref: "collaborationsOutput#" } },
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
