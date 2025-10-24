import { CASErrorCode, CASErrorMessage } from "../../enums";

export const createUpdateSchema = {
  $id: "createUpdateSchema",
  type: "object",
  tags: ["goals"],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
      },
    },
    required: ["goalId"],
  },
  body: {
    type: "object",
    properties: {
      previousProgress: {
        type: "number",
      },
      newProgress: {
        type: "number",
      },
      notes: {
        type: "string",
      },
      todos: {
        type: "array",
        items: {
          type: "string",
          format: "uuid",
        },
      },
      milestones: {
        type: "array",
        items: {
          type: "string",
          format: "uuid",
        },
      },
    },
  },
  response: {
    200: {
      description: "Successfully fetched user details.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: "FETCH_SUCCESS" },
            message: { example: "User details fetched successfully." },
            status: { example: "success" },
            data: {
              type: "null",
            },
          },
        },
      ],
    },
    400: {
      description: "Failed to fetch user details due to invalid input.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: "FETCH_ERROR" },
            message: { example: "Invalid user ID." },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
    401: {
      description:
        "Authentication failure while attempting to fetch user details.",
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
