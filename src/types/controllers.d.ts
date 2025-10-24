type CreateUser = Handler<UserInput, User>;
type LoginType = Handler<Pick<UserInput, "email" | "password">, User>;

type ForgotPassword = Handler<{ detail: string }>;
type CheckOTP = Handler<{ otp: string }, {}, { token: string }>;
type ChangePassword = Handler<
  { password: string; oldPassword: string },
  {},
  { token: string }
>;
type GetForgotPassword = Handler<{}, PasswordToken, { token: string }>;

type GetAuthUser = Handler<{}, Omit<User, "password">>;
type UpdateUser = Handler<UserInput, Omit<User, "password">>;

type CreateGoal = Handler<
  Omit<GoalInput, "ownerId">,
  Goal,
  void,
  { goalId?: string }
>;
type GetPublicGoals = Handler<void, Goal[], void, PublicGoalsQuery>;
type UpdateGoal = Handler<
  Partial<Omit<GoalInput, "ownerId">>,
  Goal,
  { goalId: string }
>;
type GetGoalsByUserId = Handler<
  void,
  Goal[],
  { userId: string },
  { cursorId?: string; privacy?: PrivacyEnum }
>;

type GetUsersGoals = Handler<void, Goal[]>;

type GetGoalById = Handler<void, Goal, { goalId: string }>;

type GetGoalsByUserId = Handler<
  void,
  Goal[],
  { userId: string },
  { cursorId?: string; privacy?: PrivacyEnum }
>;

type CreateTodo = Handler<
  Omit<TodoInput, "creatorId" | "completedById">[],
  Todo[]
>;

type GetGoalsTodo = Handler<void, Todo[], { goalId: string }>;
type GetTodoByID = Handler<void, Todo, { todoId: string }>;
type UpdateTodoByID = Handler<
  Partial<Omit<TodoInput, "creatorId" | "completedById">>,
  Todo,
  { todoId: string }
>;
type DeleteTodoByID = Handler<void, {}, { todoId: string }>;

type CreateCollaboration = Handler<
  Omit<CollaborationInput, "userId">,
  Collaboration
>;

type GetCollaborationByID = Handler<void, Collaboration, { id: string }>;
type UpdateCollaborationByID = Handler<
  Partial<Omit<CollaborationInput, "userId">>,
  Collaboration,
  { id: string }
>;
type DeleteCollaborationByID = Handler<void, Collaboration, { id: string }>;
type GetAllUserCollaboration = Handler<
  void,
  Collaboration[],
  { userId: string }
>;
type GetGoalCollaboration = Handler<void, Collaboration[], { goalId: string }>;

type UpdateUserDetail = Handler<UserUpdateData, object>;
type GetUserDetail = Handler<void, object, { userId?: string }>;
type FollowUser = Handler<void, Follower, { userId: string }>;
type UnFollowUser = Handler<void, Follower, { id: string }>;

type UserHandler = (app: import("fastify").FastifyInstance) => {
  getPopularUsers: Handler<void, object[]>;
  updateUser: UpdateUserDetail;
  getUserDetail: GetUserDetail;
  followUser: FollowUser;
  unFollowUser: UnFollowUser;
  getFollow: Handler<
    void,
    {
      isFollowing: boolean;
      isFollowedBy: boolean;
      isMutual: boolean;
    },
    { userId: string }
  >;
};

type UtilHanlder = (app: import("fastify").FastifyInstance) => {
  getCategories: Handler<void, Category[]>;
};

type MilestoneHandlers = (app: import("fastify").FastifyInstance) => {
  createMilestone: Handler<MilestoneInput, Milestone>;
  getMilestoneById: Handler<void, Milestone, { milestoneId: string }>;
  getUserMileStone: Handler<
    void,
    Milestone[],
    { userId?: string },
    { cursorId?: string; take?: number }
  >;
  getMilestonesByGoalId: Handler<
    void,
    Milestone[],
    { goalId: string },
    { cursorId?: string; privacy?: PrivacyEnum; take?: number }
  >;
  updateMilestone: Handler<
    Partial<Omit<MilestoneInput, "creatorId">>,
    Milestone,
    { milestoneId: string }
  >;
  deleteMilestone: Handler<void, Milestone, { milestoneId: string }>;
};

type MainHandler = (app: import("fastify").FastifyInstance) => {
  getMilestonesList: Handler<void, object>;
  getCategories: Handler<void, Category[]>;
  getProgressStat: Handler<
    void,
    {
      totalGoals: number;
      completed: number;
      overallProgress: number;
      progressByCategory: {
        category: string;
        progress: number;
      }[];
    }
  >;
};

type ActivityHandler = (app: import("fastify").FastifyInstance) => {
  createActivity: Handler<ActivityInput, Activity>;
  getActivities: Handler<void, Activity[], { userId?: string }>;
};

type CommentHanlder = (app: import("fastify").FastifyInstance) => {
  createComment: Handler<Omit<CommentInput, "userId">, Comments>;
  getGoalComments: Handler<void, Comments[], { goalId: string }>;
  getUserComments: Handler<void, Comments[], { userId?: string }>;
  getCommentById: Handler<void, Comment, { id: string }>;
  updateComment: Handler<
    Pick<CommentInput, "content">,
    Comments,
    { id: string }
  >;
  deleteComment: Handler<void, void, { id: string }>;
};

type UpdatesHandler = (app: import("fastify").FastifyInstance) => {
  createUpdate: Handler<UpdatesInput, MilestoneUpdates[], { goalId: string }>;
  getMilestoneUpdates: Handler<void, Updtae[], { milestoneId: string }>;
};
