import {
  CASSuccessCode,
  CASSuccessMessage,
  CASErrorCode,
  CASErrorMessage,
} from "../../enums";

export const getActivitySchema = {
  $id: "getActivitySchema",
  tags: ["activity"],
  description: "Schema for getting acitivities of a user",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
      },
    },
    required: [],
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
            data: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: {
                    type: "string",
                    format: "uuid",
                  },
                  userId: {
                    type: "string",
                    format: "uuid",
                  },
                  actorId: {
                    type: "string",
                    format: "uuid",
                  },
                  goalId: {
                    type: "string",
                    format: "uuid",
                  },
                  message: {
                    type: "string",
                  },
                  type: {
                    type: "string",
                  },
                  goal: { $ref: "goalOutput#" },
                  user: { $ref: "userOutput#" },
                  actor: { $ref: "userOutput#" },
                },
              },
            },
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
