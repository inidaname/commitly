export class MainService {
  private prisma;
  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async fetchDashboardDetails(userId: string) {
    return await this.prisma.user.findUnique({
      where: { id: userId },
      omit: { password: true },
      include: {
        _count: { select: { passwordTokens: false } },
      },
    });
  }

  fetchCategories() {
    return this.prisma.category.findMany();
  }

  async fetchMilestones(userId: string) {
    const milestone = await this.prisma.milestone.findMany({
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
      include: {
        goal: true,
        createdBy: { include: { user: { omit: { password: false } } } },
      },
      take: 5,
      orderBy: { createdAt: "asc" },
    });

    return milestone;
  }

  async fetchProgressStats(userId: string) {
    const goals = await this.prisma.goal.findMany({
      where: {
        OR: [{ ownerId: userId }, { collaborators: { some: { userId } } }],
      },
      include: {
        category: true,
      },
    });

    const totalGoals = goals.length;
    const completedGoals = goals.filter(
      (goal) => goal.status === "COMPLETED"
    ).length;

    const overallProgress =
      totalGoals > 0
        ? Math.round(
            goals.reduce((acc, goal) => acc + (Number(goal.progress) || 0), 0) /
              totalGoals
          )
        : 0;

    // Map to hold category progress
    const categoryProgress: Record<
      string,
      { total: number; progressSum: number }
    > = {};

    for (const goal of goals) {
      const categoryName = goal.category?.name || "Uncategorized";
      if (!categoryProgress[categoryName]) {
        categoryProgress[categoryName] = { total: 0, progressSum: 0 };
      }
      categoryProgress[categoryName].total += 1;
      categoryProgress[categoryName].progressSum += Number(goal.progress) || 0;
    }

    const progressByCategory = Object.entries(categoryProgress).map(
      ([category, { total, progressSum }]) => ({
        category,
        progress: Math.round(progressSum / total),
      })
    );

    return {
      totalGoals,
      completed: completedGoals,
      overallProgress,
      progressByCategory,
    };
  }
}
