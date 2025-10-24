import StatusCode from "status-code-enum";
import { CASErrorCode, CASErrorMessage } from "../utils/enums";

export class CommunityService {
  private prisma;
  private include = {
    _count: true,
    completedSteps: true,
    completedTodo: true,
    createdSteps: true,
    createdTodo: true,
    goal: true,
    Milestone: true,
    user: { omit: { email: true, password: true } },
  };

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async createCollaboration(data: CollaborationInput) {
    const goal = await this.prisma.goal.findFirst({
      where: { id: data.goalId, ownerId: data.userId },
    });

    if (goal) {
      throw {
        statusCode: StatusCode.ClientErrorBadRequest,
        status: "error",
        code: CASErrorCode.SUSPICIOUS_ACTIVITY,
        message: CASErrorMessage.SUSPICIOUS_ACTIVITY,
      };
    }

    return this.prisma.collaboration.create({
      data,
      include: this.include,
    });
  }

  async getCollaborationById(id: string, userId: string) {
    return this.prisma.collaboration.findUnique({
      where: {
        id,
        OR: [
          { userId },
          {
            goal: {
              OR: [
                { ownerId: userId },
                { privacy: "PUBLIC" },
                {
                  AND: [
                    { privacy: "FRIENDS_ONLY" },
                    {
                      owner: {
                        followers: {
                          some: {
                            AND: [
                              { followerId: userId },
                              { followingId: userId },
                            ],
                          },
                        },
                      },
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
      include: this.include,
    });
  }

  async getAllGoalCollaborations(goalId: string, userId: string) {
    return this.prisma.collaboration.findMany({
      where: {
        goalId,
        OR: [
          { userId },
          {
            goal: {
              OR: [
                { ownerId: userId },
                { privacy: "PUBLIC" },
                {
                  AND: [
                    { privacy: "FRIENDS_ONLY" },
                    {
                      owner: {
                        followers: {
                          some: {
                            AND: [
                              { followerId: userId },
                              { followingId: userId },
                            ],
                          },
                        },
                      },
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
      include: this.include,
    });
  }

  async getAllUsersCollaborations(userId: string) {
    return this.prisma.collaboration.findMany({
      where: {
        userId,
        OR: [
          {
            goal: {
              OR: [
                { ownerId: userId },
                { privacy: "PUBLIC" },
                {
                  AND: [
                    { privacy: "FRIENDS_ONLY" },
                    {
                      owner: {
                        followers: {
                          some: {
                            AND: [
                              { followerId: userId },
                              { followingId: userId },
                            ],
                          },
                        },
                      },
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
      include: this.include,
    });
  }

  async editCollaboration(
    id: string,
    userId: string,
    data: Partial<CollaborationInput>
  ) {
    return this.prisma.collaboration.update({
      where: { id, OR: [{ userId }, { goal: { ownerId: userId } }] },
      data,
      include: this.include,
    });
  }

  async removeCollaboration(id: string, userId: string) {
    return this.prisma.collaboration.delete({
      where: { id, OR: [{ userId }, { goal: { ownerId: userId } }] },
    });
  }
}
