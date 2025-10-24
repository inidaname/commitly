// schemas/enums.js
export const PasswordTokenStatus = {
  $id: "PasswordTokenStatus",
  type: "string",
  enum: ["Used", "Active", "Expired"],
};

export const Privacy = {
  $id: "Privacy",
  type: "string",
  enum: ["Public", "Private", "Friends Only"],
};

export const GoalStatus = {
  $id: "GoalStatus",
  type: "string",
  enum: ["In Progress", "Completed", "Abandoned"],
};

export const Role = {
  $id: "Role",
  type: "string",
  enum: ["Owner", "Member"],
};

export const ReactionType = {
  $id: "ReactionType",
  type: "string",
  enum: ["Like", "Celebrate", "Inspire"],
};

export const CelebrationType = {
  $id: "CelebrationType",
  type: "string",
  enum: ["Completion", "Streak", "Community Recognition"],
};

export const ResponseStatus = {
  $id: "ResponseStatus",
  type: "string",
  enum: ["success", "error", "warning"],
};
