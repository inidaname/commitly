export class MilestoneService {
  private prisma;
  private include = {
    createdBy: {
      include: { user: { omit: { password: true, email: true } } },
    },
    goal: true,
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
  };

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async createMileStone({ creatorId, ...rest }: MilestoneInput) {
    const collaborator = await this.prisma.collaboration.findFirst({
      where: { userId: creatorId, goalId: rest.goalId },
      select: { id: true },
    });

    if (!collaborator) {
      throw {
        message: "User is not a coloborator",
        code: 4012,
        status: "error",
        statusCode: 400,
      };
    }

    const milestone = await this.prisma.milestone.create({
      data: { ...rest, creatorId: collaborator.id },
      include: this.include,
    });

    const [milestones, completed] = await Promise.all([
      this.prisma.milestone.count({
        where: { goalId: rest.goalId },
      }),
      this.prisma.milestone.count({
        where: {
          AND: [{ goalId: rest.goalId }, { isCompleted: { equals: true } }],
        },
      }),
    ]);
    await this.prisma.goal.update({
      where: { id: rest.goalId },
      data: { progress: completed / milestones },
    });

    return milestone;
  }

  async getMilestoneById(milestoneId: string, userId: string) {
    return await this.prisma.milestone.findUnique({
      where: {
        id: milestoneId,
        goal: {
          OR: [
            { ownerId: userId },
            { collaborators: { some: { userId } } },
            { privacy: "PUBLIC" },
            {
              AND: [
                { privacy: "FRIENDS_ONLY" }, // Goal is friends-only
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
      },
      include: this.include,
    });
  }

  async getUserMilstones(userId: string, cursorId?: string, take = 5) {
    return await this.prisma.milestone.findMany({
      where: {
        OR: [
          { creatorId: userId },
          {
            goal: {
              OR: [
                { ownerId: userId },
                { collaborators: { some: { userId } } },
              ],
            },
          },
        ],
      },
      take,
      skip: cursorId ? 1 : 0,
      cursor: cursorId ? { id: cursorId } : undefined,
      orderBy: { createdAt: "asc" },
      include: this.include,
    });
  }

  async getMilestonesByGoalId(
    goalId: string,
    userId: string,
    cursorId?: string,
    take = 5
  ) {
    return await this.prisma.milestone.findMany({
      where: {
        goalId,
        goal: {
          OR: [
            { ownerId: userId },
            { collaborators: { some: { userId } } },
            { privacy: "PUBLIC" },
            {
              AND: [
                { privacy: "FRIENDS_ONLY" }, // Goal is friends-only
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
      },
      take,
      skip: cursorId ? 1 : 0,
      cursor: cursorId ? { id: cursorId } : undefined,
      orderBy: { createdAt: "asc" },
      include: this.include,
    });
  }

  async updateMilestone(
    milestoneId: string,
    data: Partial<MilestoneInput>,
    userId: string
  ) {
    const milestone = await this.getMilestoneById(milestoneId, userId);

    if (!milestone) {
      throw new Error("Milestone not found");
    }

    if (milestone.creatorId !== userId) {
      throw new Error(
        "Access denied: You are not the creator of this milestone"
      );
    }

    return await this.prisma.milestone.update({
      where: { id: milestoneId },
      data,
      include: this.include,
    });
  }

  async deleteMilestone(milestoneId: string, userId: string) {
    const milestone = await this.getMilestoneById(milestoneId, userId);

    if (!milestone) {
      throw new Error("Milestone not found");
    }

    // if (milestone.creatorId !== userId) {
    //   throw new Error(
    //     "Access denied: You are not the creator of this milestone"
    //   );
    // }

    return await this.prisma.milestone.delete({
      where: { id: milestoneId },
    });
  }
}
