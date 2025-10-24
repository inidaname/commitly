import { ActivityType } from "@prisma/client";

export class ActivityService {
  private prisma;
  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  /**
   *
   * @param userId Owner of the acted upon resources
   * @param actorId Authenticated user acting on resource
   * @param message Message to describe the action
   * @param type Enum type of activity
   * @param goalId Goal id acting upon
   */
  async addActivity(
    userId: string,
    message: string,
    type: ActivityType,
    actorId?: string,
    goalId?: string
  ) {
    return await this.prisma.activity.create({
      data: { message, type, actorId, userId, goalId },
      include: {
        actor: { omit: { password: true, email: true } },
        user: { omit: { email: true, password: true } },
        goal: true,
      },
    });
  }

  async fetchActivity(id: string) {
    return await this.prisma.activity.findMany({
      where: { OR: [{ actorId: id }, { userId: id }] },
      include: {
        actor: { omit: { password: true, email: true } },
        user: { omit: { email: true, password: true } },
        goal: true,
      },
      take: 5,
      orderBy: { createdAt: "asc" },
    });
  }
}
