export class UpdatesService {
  private prisma;

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async addUpdate(data: Omit<UpdatesInput, "milestones" | "todos">) {
    console.log("data", data);
    return await this.prisma.updates.create({
      data,
      include: {
        _count: true,
        MilestoneUpdates: { include: { milestone: true } },
        CompletedTodos: { select: { title: true, id: true } },
        updatedBy: { omit: { password: true, email: true } },
      },
    });
  }

  async connectMilestoneUpdate(body: {
    updateId: string;
    detail: Pick<UpdatesInput, "milestones" | "todos">;
  }) {
    const data = body.detail.milestones.map((value) => ({
      updatesId: body.updateId,
      milestoneId: value,
    }));

    await Promise.all(
      body.detail.milestones.map((milestone) =>
        this.prisma.milestone.update({
          where: { id: milestone },
          data: { isCompleted: true },
        })
      )
    );

    return await this.prisma.milestoneUpdates.createManyAndReturn({
      data,
      include: { milestone: true },
    });
  }

  async fetchMilestonesUpdates(id: string) {
    return await this.prisma.updates.findMany({
      where: {
        OR: [
          { MilestoneUpdates: { every: { milestoneId: { equals: id } } } },
          { CompletedTodos: { some: { id: { equals: id } } } },
        ],
      },
      include: {
        CompletedTodos: true,
        MilestoneUpdates: { include: { milestone: true } },
        updatedBy: {
          omit: { password: true, email: true },
          include: { Profile: true },
        },
      },
    });
  }

  async fetchUpdates(milestoneId: string) {
    return await this.prisma.milestoneUpdates.findMany({
      where: { milestoneId: { equals: milestoneId } },
      include: {
        milestone: { include: { goal: true } },
        updates: {
          include: {
            CompletedTodos: true,
            MilestoneUpdates: { include: { milestone: true } },
            updatedBy: {
              omit: { password: true, email: true },
              include: { Profile: true },
            },
          },
        },
      },
    });
  }
}
