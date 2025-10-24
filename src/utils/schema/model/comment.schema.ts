import {
  CASSuccessCode,
  CASSuccessMessage,
  CASErrorCode,
  CASErrorMessage,
} from "../../enums";

export const commentInputSchema = {
  $id: "commentInputSchema",
  type: "object",
  description: "Defines the input structure for creating or updating a comment",
  properties: {
    goalId: {
      type: "string",
      format: "uuid",
      description: "The ID of the goal associated with the comment",
    },
    userId: {
      type: "string",
      format: "uuid",
      description: "The ID of the user creating the comment",
    },
    content: {
      type: "string",
      minLength: 1,
      maxLength: 500,
      description:
        "The content of the comment, must be between 1 and 500 characters",
    },
  },
  required: ["goalId", "userId", "content"],
};

export const commentExtraSchema = {
  $id: "commentExtraSchema",
  type: "object",
  description:
    "Defines the detail structure for creating or updating a comment",
  properties: {
    goal: {
      $ref: "goalOutput#",
      // description: "The object of the goal associated with the comment",
    },
    user: {
      $ref: "userOutput#",
      // description: "The object of the user creating the comment",
    },
    createdAt: {
      type: "string",
      format: "date-time",
      description: "The timestamp when the comment was created",
    },
    updatedAt: {
      type: "string",
      format: "date-time",
      description: "The timestamp when the comment was last updated",
    },
  },
};

export const commentOutputSchema = {
  $id: "commentOutputSchema",
  type: "object",
  description: "Defines the structure of the response for a comment.",
  allOf: [{ $ref: "commentInputSchema#" }, { $ref: "commentExtraSchema#" }],
};

export const createCommentSchema = {
  $id: "createCommentSchema",
  summary: "Add comment goal",
  description: "Defines the structure for creating a new comment for a goal.",
  tags: ["comment"],
  security: [{ bearerAuth: [] }],
  body: { $ref: "commentInputSchema#" },
  response: {
    201: {
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_CREATED },
            message: { example: CASSuccessMessage.DATA_CREATED },
            status: { example: "success" },
            data: { $ref: "commentOutputSchema#" },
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

export const deleteCommentSchema = {
  $id: "deleteCommentSchema",
  summary: "Delete comment",
  description: "Defines the structure for deleting a comment by its ID.",
  tags: ["comment"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description: "The ID of the comment to delete",
      },
    },
    required: ["id"],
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
            data: { type: "null" },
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

export const getCommentByIdSchema = {
  $id: "getCommentByIdSchema",
  summary: "Get comment by ID",
  description: "Defines the structure for retrieving a comment by its ID.",
  tags: ["comment"],
  // security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description: "The ID of the comment to retrieve",
      },
    },
    required: ["id"],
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
            data: { $ref: "commentOutputSchema#" },
          },
        },
      ],
    },
    404: {
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.DATA_TYPE_MISMATCH },
            message: { example: CASErrorMessage.DATA_TYPE_MISMATCH },
            status: { example: "error" },
            statusCode: { example: 404 },
          },
        },
      ],
    },
  },
};

export const getCommentsByUserIdSchema = {
  $id: "getCommentsByUserIdSchema",
  summary: "Get comments by user ID",
  description: "Defines the structure for retrieving comments by a user ID.",
  tags: ["comment"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
        description: "The ID of the user whose comments to retrieve",
      },
    },
    required: ["userId"],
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
            data: {
              type: "array",
              items: { $ref: "commentOutputSchema#" },
            },
          },
        },
      ],
    },
  },
};

export const getCommentsByGoalIdSchema = {
  $id: "getCommentsByGoalIdSchema",
  summary: "Get comments by goal ID",
  description: "Defines the structure for retrieving comments by a goal ID.",
  tags: ["comment"],
  // security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "The ID of the goal whose comments to retrieve",
      },
    },
    required: ["goalId"],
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
            data: {
              type: "array",
              items: { $ref: "commentOutputSchema#" },
            },
          },
        },
      ],
    },
  },
};

export const updateCommentSchema = {
  $id: "updateCommentSchema",
  summary: "Update comment",
  description: "Defines the structure for updating an existing comment.",
  tags: ["comment"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description: "The ID of the comment to update",
      },
    },
    required: ["id"],
  },
  body: {
    type: "object",
    properties: {
      content: {
        type: "string",
        minLength: 1,
        maxLength: 500,
        description:
          "The content of the comment, must be between 1 and 500 characters",
      },
    },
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
            data: { $ref: "commentOutputSchema#" },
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
  },
};
