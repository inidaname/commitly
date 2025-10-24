import { CASErrorCode, CASErrorMessage } from "../../enums";

export const getMainRouteSchema = {
  $id: "getMainRouteSchema",
  type: "object",
  summary: "Main Route",
  description: "Route for fetching dashboard data",
  security: [{ bearerAuth: [] }],
  tags: ["Main"],
  query: {
    type: "object",
    description: "Optional user ID to fetch details for a specific user.",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
        description: "The ID of the user to fetch details for.",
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
export const getMainStatsSchema = {
  $id: "getMainStatsSchema",
  type: "object",
  summary: "Progress Statistics",
  description: "Route for fetching progress statistics dashboard data",
  security: [{ bearerAuth: [] }],
  tags: ["Main"],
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
              type: "object",
              properties: {
                totalGoals: { type: "number" },
                completed: { type: "number" },
                overallProgress: { type: "number" },
                progressByCategory: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      category: { type: "string" },
                      progress: { type: "number" },
                    },
                  },
                },
              },
            },
          },
        },
      ],
    },
    400: {
      description: "Failed to data due to invalid input.",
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

export const categoriesSchema = {
  $id: "categoriesSchema",
  type: "object",
  summary: "List Categories",
  description: "",
  tags: ["Main"],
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
              type: "array",
              items: {
                type: "object",
                properties: {
                  id: { type: "string", format: "uuid" },
                  name: { type: "string" },
                  description: { type: "string" },
                },
              },
            },
          },
        },
      ],
    },
  },
};

export const getMainMilestoneSchema = {
  $id: "getMainMilestoneSchema",
  type: "object",
  summary: "Main Route",
  description: "Route for fetching dashboard data",
  security: [{ bearerAuth: [] }],
  tags: ["Main"],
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
            data: { type: "array", items: { $ref: "milestoneOutput#" } },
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
