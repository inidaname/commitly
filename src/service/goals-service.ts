export class GoalService {
  private prisma;
  private include = {
    _count: true,
    aiSuggestions: true,
    celebrations: true,
    collaborators: {
      select: { user: { omit: { password: true, email: true } }, role: true },
    },
    comments: { include: { user: true } },
    milestones: {
      include: {
        MilestoneUpdates: {
          include: {
            updates: {
              include: {
                CompletedTodos: true,
                updatedBy: {
                  omit: { password: true, email: true },
                  include: { Profile: true },
                },
              },
            },
          },
        },
      },
    },
    nextSteps: {
      include: { ThreeSteps: true },
    },
    reactions: {
      include: { goal: false, user: { omit: { password: true, email: true } } },
    },
    todos: true,
    owner: {
      omit: { password: true, email: true },
      include: { Profile: true },
    },
    category: true,
    Activity: {
      include: {
        actor: { omit: { password: true, email: true } },
        user: { omit: { email: true, password: true } },
      },
    },
  };

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async createGoal(data: GoalInput, id?: string) {
    if (id) {
      return await this.prisma.goal.update({
        where: { id },
        data,
        include: this.include,
      });
    }
    return await this.prisma.goal.create({
      data: {
        ...data,
        collaborators: { create: { userId: data.ownerId, role: "OWNER" } },
      },
      include: this.include,
    });
  }

  async getAllPublicGoals(
    userId?: string,
    cursorId?: string,
    visibility: PrivacyEnum = "PUBLIC",
    status?: GoalStatusEnum
  ) {
    return await this.prisma.goal.findMany({
      where: {
        OR: [
          { ownerId: userId },
          { collaborators: { some: { userId } } },
          { privacy: visibility, status },
          {
            AND: [
              { privacy: "FRIENDS_ONLY" },
              {
                owner: {
                  followers: {
                    some: {
                      AND: [{ followerId: userId }, { followingId: userId }],
                    },
                  },
                },
              },
            ],
          },
        ],
      },
      take: 5,
      skip: cursorId ? 1 : 0,
      cursor: cursorId ? { id: cursorId } : undefined,
      orderBy: { createdAt: "asc" },
      include: this.include,
    });
  }

  async getUsersGoals({ userId, authUser, cursorId, privacy }: GoalParams) {
    return await this.prisma.goal.findMany({
      where: {
        OR: [
          { ownerId: userId },
          {
            OR: [
              { privacy: privacy },
              { collaborators: { some: { userId } } },
              {
                AND: [
                  { privacy: "FRIENDS_ONLY" },
                  {
                    owner: {
                      followers: {
                        some: {
                          AND: [
                            { followerId: authUser },
                            { followingId: authUser },
                          ],
                        },
                      },
                    },
                  },
                ],
              },
            ],
          },
        ],
      },
      take: 5,
      skip: cursorId ? 1 : 0,
      cursor: cursorId ? { id: cursorId } : undefined,
      orderBy: { createdAt: "asc" },
      include: this.include,
    });
  }

  async getSingleGoal(id: string, userId: string) {
    return await this.prisma.goal.findUnique({
      where: {
        id,
        OR: [
          { ownerId: userId },
          { collaborators: { some: { userId } } },
          { privacy: "PUBLIC" },
          {
            AND: [
              { privacy: "FRIENDS_ONLY" },
              {
                owner: {
                  followers: {
                    some: {
                      AND: [{ followerId: userId }, { followingId: userId }],
                    },
                  },
                },
              },
            ],
          },
        ],
      },
      include: this.include,
    });
  }

  async editGoal(id: string, userId: string, data: Partial<GoalInput>) {
    return await this.prisma.goal.update({
      where: { id, ownerId: userId },
      data,
      include: this.include,
    });
  }

  async removeGoal(id: string, userId: string) {
    return await this.prisma.goal.delete({ where: { id, ownerId: userId } });
  }
}

interface GoalParams {
  userId: string;
  cursorId?: string;
  authUser?: string;
  privacy?: PrivacyEnum;
}
