import {
  CASSuccessCode,
  CASSuccessMessage,
  CASErrorCode,
  CASErrorMessage,
} from "../../enums";

export const milestoneInput = {
  $id: "milestoneInput",
  type: "object",
  // summary: "Input schema for creating or updating a milestone",
  description:
    "Defines the required fields for creating or updating a milestone.",
  properties: {
    title: {
      type: "string",
      description: "The title of the milestone.",
    },
    description: {
      type: "string",
      description: "A detailed description of the milestone.",
    },
    goalId: {
      type: "string",
      format: "uuid",
      description: "The ID of the goal associated with the milestone.",
    },
    dueDate: {
      type: "string",
      format: "date-time",
      description: "The due date for the milestone.",
    },
  },
  required: ["title", "goalId"],
};

export const milestoneOutput = {
  $id: "milestoneOutput",
  type: "object",
  // summary: "Output schema for a milestone",
  description: "Defines the structure of the response for a milestone.",
  allOf: [
    { $ref: "base#" },
    { $ref: "timestamps#" },
    { $ref: "milestoneInput#" },
  ],
  properties: {
    id: {
      type: "string",
      format: "uuid",
      description: "The unique identifier of the milestone.",
    },
    createdBy: {
      oneOf: [{ $ref: "userOutput#" }, { type: "null" }],
      description: "Details of the user who created the milestone.",
    },
    goal: {
      oneOf: [{ $ref: "goalOutput#" }, { type: "null" }],
      description: "Details of the associated goal.",
    },
  },
};

export const createMilestoneSchema = {
  $id: "createMilestoneSchema",
  tags: ["milestone"],
  // summary: "Schema for creating a milestone",
  description: "Defines the structure for creating a new milestone.",
  security: [{ bearerAuth: [] }],
  body: { $ref: "milestoneInput#" },
  response: {
    201: {
      description: "Successfully created the milestone.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_CREATED },
            message: { example: CASSuccessMessage.DATA_CREATED },
            status: { example: "success" },
            data: { $ref: "milestoneOutput#" },
          },
        },
      ],
    },
    401: {
      description: "Failed to create the milestone due to invalid input.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
  },
};

export const getMilestoneByIdSchema = {
  $id: "getMilestoneByIdSchema",
  tags: ["milestone"],
  // summary: "Schema for fetching a milestone by its ID",
  description:
    "Defines the structure for fetching a milestone by its unique identifier.",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      milestoneId: {
        type: "string",
        format: "uuid",
        description: "The ID of the milestone to fetch.",
      },
    },
    required: ["milestoneId"],
  },
  response: {
    200: {
      description: "Successfully fetched the milestone.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: { $ref: "milestoneOutput#" },
          },
        },
      ],
    },
    401: {
      description: "Milestone not found.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 404 },
          },
        },
      ],
    },
  },
};

export const getMilestonesByGoalIdSchema = {
  $id: "getMilestonesByGoalIdSchema",
  tags: ["milestone"],
  // summary: "Schema for fetching milestones by goal ID",
  description:
    "Defines the structure for fetching milestones associated with a specific goal.",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      goalId: {
        type: "string",
        format: "uuid",
        description: "The ID of the goal to fetch milestones for.",
      },
    },
    required: ["goalId"],
  },
  query: {
    type: "object",
    properties: {
      cursorId: {
        type: "string",
        format: "uuid",
        description: "The cursor ID for pagination.",
      },
      take: {
        type: "integer",
        description: "The number of milestones to fetch.",
        default: 5,
      },
    },
  },
  response: {
    200: {
      description: "Successfully fetched milestones.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: {
              type: "array",
              items: { $ref: "milestoneOutput#" },
            },
          },
        },
      ],
    },
  },
};

export const getMilestonesByUserIdSchema = {
  $id: "getMilestonesByUserIdSchema",
  tags: ["milestone"],
  // summary: "Schema for fetching milestones by goal ID",
  description:
    "Defines the structure for fetching milestones associated with a specific user.",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
        description: "The ID of the user to fetch milestones for.",
      },
    },
  },
  query: {
    type: "object",
    properties: {
      cursorId: {
        type: "string",
        format: "uuid",
        description: "The cursor ID for pagination.",
      },
      take: {
        type: "integer",
        description: "The number of milestones to fetch.",
        default: 5,
      },
    },
  },
  response: {
    200: {
      description: "Successfully fetched milestones.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_RETRIEVED },
            message: { example: CASSuccessMessage.DATA_RETRIEVED },
            status: { example: "success" },
            data: {
              type: "array",
              items: { $ref: "milestoneOutput#" },
            },
          },
        },
      ],
    },
  },
};

export const updateMilestoneSchema = {
  $id: "updateMilestoneSchema",
  tags: ["milestone"],
  // summary: "Schema for updating a milestone",
  description: "Defines the structure for updating an existing milestone.",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      milestoneId: {
        type: "string",
        format: "uuid",
        description: "The ID of the milestone to update.",
      },
    },
    required: ["milestoneId"],
  },
  body: { $ref: "milestoneInput#" },
  response: {
    200: {
      description: "Successfully updated the milestone.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_UPDATED },
            message: { example: CASSuccessMessage.DATA_UPDATED },
            status: { example: "success" },
            data: { $ref: "milestoneOutput#" },
          },
        },
      ],
    },
    400: {
      description: "Failed to update the milestone due to invalid input.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
  },
};

export const deleteMilestoneSchema = {
  $id: "deleteMilestoneSchema",
  tags: ["milestone"],
  // summary: "Schema for deleting a milestone",
  description: "Defines the structure for deleting a milestone by its ID.",
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    properties: {
      milestoneId: {
        type: "string",
        format: "uuid",
        description: "The ID of the milestone to delete.",
      },
    },
    required: ["milestoneId"],
  },
  response: {
    200: {
      description: "Successfully deleted the milestone.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: CASSuccessCode.DATA_DELETED },
            message: { example: CASSuccessMessage.DATA_DELETED },
            status: { example: "success" },
          },
        },
      ],
    },
    404: {
      description: "Milestone not found.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: CASErrorCode.UNAUTHORIZED_ACCESS },
            message: { example: CASErrorMessage.UNAUTHORIZED_ACCESS },
            status: { example: "error" },
            statusCode: { example: 404 },
          },
        },
      ],
    },
  },
};
