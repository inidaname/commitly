import { CASErrorCode, CASErrorMessage } from "../../enums";

export const followersInput = {
  $id: "followersInput",
  type: "object",
  summary: "Input schema for creating a follower-following relationship",
  description:
    "Defines the required fields to establish a follower-following relationship between users.",
  properties: {
    followerId: {
      type: "string",
      format: "uuid",
      description:
        "The ID of the authenticated user who wants to follow another user.",
    },
    followingId: {
      type: "string",
      format: "uuid",
      description: "The ID of the user account to be followed.",
    },
  },
  required: ["followerId", "followingId"],
};

export const followersOutput = {
  $id: "followersOutput",
  type: "object",
  summary: "Output schema for a follower-following relationship",
  description:
    "Defines the structure of the response for a follower-following relationship, including metadata.",
  allOf: [
    { $ref: "base#" },
    { $ref: "followersInput#" },
    { $ref: "timestamps#" },
  ],
  properties: {
    follower: {
      oneOf: [{ $ref: "userOutput#" }, { type: "null" }],
      description: "Details of the user who is following.",
    },
    following: {
      oneOf: [{ $ref: "userOutput#" }, { type: "null" }],
      description: "Details of the user being followed.",
    },
  },
};

export const followSchema = {
  $id: "followSchema",
  type: "object",
  summary: "Schema for following a user",
  description:
    "Defines the parameters and response structure for following a user by their user ID.",
  tags: ["user"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    description: "Parameters required to follow a user.",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
        description: "The ID of the user to follow.",
      },
    },
    required: ["userId"],
  },
  response: {
    201: {
      description: "Successfully followed the user.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: "FOLLOW_SUCCESS" },
            message: { example: "User followed successfully." },
            status: { example: "success" },
          },
        },
      ],
    },
    400: {
      description: "Failed to follow the user due to invalid input.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: "FOLLOW_ERROR" },
            message: { example: "Invalid user ID or already following." },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
    401: {
      description:
        "Authentication failure while attempting to follow the user.",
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

export const checkFollowSchema = {
  $id: "checkFollowSchema",
  type: "object",
  summary: "Schema for checking user followong",
  description:
    "Defines the parameters and response structure for shecking if a user is already following or being followed by their user ID.",
  tags: ["user"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    description: "Parameters required to follow a user.",
    properties: {
      userId: {
        type: "string",
        format: "uuid",
        description: "The ID of the user to check follow.",
      },
    },
    required: ["userId"],
  },
  response: {
    200: {
      description: "Successfully checked user follow.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: "FOLLOW_SUCCESS" },
            message: { example: "User followed successfully." },
            status: { example: "success" },
            data: {
              type: "object",
              properties: {
                isFollowing: { type: "boolean" },
                isFollowedBy: { type: "boolean" },
                isMutual: { type: "boolean" },
              },
            },
          },
        },
      ],
    },
    // 400: {
    //   description: "Failed to follow the user due to invalid input.",
    //   allOf: [
    //     { $ref: "errorResponse#" },
    //     {
    //       properties: {
    //         code: { example: "FOLLOW_ERROR" },
    //         message: { example: "Invalid user ID or already following." },
    //         status: { example: "error" },
    //         statusCode: { example: 400 },
    //       },
    //     },
    //   ],
    // },
    401: {
      description:
        "Authentication failure while attempting to follow the user.",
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

export const unFollowSchema = {
  $id: "unFollowSchema",
  type: "object",
  summary: "Schema for unfollowing a user",
  description:
    "Defines the parameters and response structure for unfollowing a user.",
  tags: ["user"],
  security: [{ bearerAuth: [] }],
  params: {
    type: "object",
    description: "Parameters required to unfollow a user.",
    properties: {
      id: {
        type: "string",
        format: "uuid",
        description:
          "The ID of the follow object, not the follower or following user ID.",
      },
    },
    required: ["id"],
  },
  response: {
    200: {
      description: "Successfully unfollowed the user.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: "UNFOLLOW_SUCCESS" },
            message: { example: "User unfollowed successfully." },
            status: { example: "success" },
          },
        },
      ],
    },
    400: {
      description: "Failed to unfollow the user due to invalid input.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: "UNFOLLOW_ERROR" },
            message: { example: "Invalid follow object ID." },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
    401: {
      description:
        "Authentication failure while attempting to unfollow the user.",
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

export const updateUserSchema = {
  $id: "updateUserSchema",
  type: "object",
  summary: "Schema for updating user details",
  description:
    "Defines the structure for updating user details, including required fields and response structure.",
  security: [{ bearerAuth: [] }],
  tags: ["user"],
  body: {
    type: "object",
    description: "Details of the user to be updated.",
    properties: {
      avatarUrl: {
        type: "string",
        description: "The user avatar URL.",
      },
      bio: {
        type: "string",
        description: "The bio details of the user.",
      },
      fullName: {
        type: "string",
        description: "The user full name.",
      },
    },
  },
  response: {
    200: {
      description: "Successfully updated user details.",
      allOf: [
        { $ref: "successResponse#" },
        {
          properties: {
            code: { example: "UPDATE_SUCCESS" },
            message: { example: "User details updated successfully." },
            status: { example: "success" },
          },
        },
      ],
    },
    400: {
      description: "Failed to update user details due to invalid input.",
      allOf: [
        { $ref: "errorResponse#" },
        {
          properties: {
            code: { example: "UPDATE_ERROR" },
            message: { example: "Invalid input or missing required fields." },
            status: { example: "error" },
            statusCode: { example: 400 },
          },
        },
      ],
    },
    401: {
      description:
        "Authentication failure while attempting to update user details.",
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

export const getUserSchema = {
  $id: "getUserSchema",
  type: "object",
  summary: "Schema for fetching user details",
  description:
    "Defines the structure for fetching user details. If a user ID is provided, fetches details for that user; otherwise, fetches details for the authenticated user.",
  security: [{ bearerAuth: [] }],
  tags: ["user"],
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

export const getPopularUserSchema = {
  $id: "getPopularUserSchema",
  type: "object",
  summary: "Schema for fetching popular user details",
  description:
    "Defines the structure for fetching user details. If a user ID is provided, fetches details for that user; otherwise, fetches details for the authenticated user.",
  tags: ["user"],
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
                  username: { type: "string" },
                  Profile: {
                    type: "object",
                    properties: {
                      id: { type: "string", format: "uuid" },
                      userId: { type: "string", format: "uuid" },
                      avatarUrl: { type: "string" },
                      bio: { type: "string" },
                      fullName: { type: "string" },
                      location: { type: "string" },
                      website: { type: "string" },
                      createdAt: { type: "string", format: "date-time" },
                      updatedAt: { type: "string", format: "date-time" },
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
