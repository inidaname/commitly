type UserInput = Omit<User, "updatedAt" | "totalPoint" | "createdAt" | "id">;
type ProfileInput = Omit<Profile, "updatedAt" | "createdAt" | "id">;

type GoalInput = Omit<Goal, "updatedAt" | "createdAt" | "id">;
type TodoInput = Omit<Todo, "createdAt" | "id">;
type CollaborationInput = Omit<Collaboration, "createdAt" | "id">;
type FollowerInput = Omit<Follower, "createdAt" | "id">;
interface PublicGoalsQuery {
  userId?: string;
  cursorId?: string;
  visibility: PrivacyEnum = "PUBLIC";
  status?: GoalStatusEnum;
}

type MilestoneInput = Omit<Milestone, "completedAt" | "createdAt" | "id">;

type UserUpdateData = ProfileInput;
type ActivityInput = Omit<Activity, "id" | "createdAt">;
type CommentInput = Omit<Comments, "createdAt" | "updatedAt" | "id">;
type UpdatesInput = Omit<Update, "date" | "id"> & {
  milestones: string[];
  todos: string[];
};
