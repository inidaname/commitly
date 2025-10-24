export class CommentsService {
  private prisma;

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async addComment(data: CommentInput) {
    return await this.prisma.comment.create({
      data,
      include: {
        goal: true,
        user: {
          omit: { password: true, email: true },
          include: { Profile: true },
        },
      },
    });
  }

  async fetchGoalsComments(goalId: string) {
    return await this.prisma.comment.findMany({
      where: { goalId },
      take: 5,
      orderBy: { createdAt: "asc" },
      include: {
        user: {
          omit: { password: true, email: true },
          include: { Profile: true },
        },
      },
    });
  }

  async fetchUserComments(userId: string) {
    return await this.prisma.comment.findMany({
      where: { userId },
      take: 5,
      orderBy: { createdAt: "asc" },
      include: {
        goal: true,
      },
    });
  }

  async fetchCommentById(id: string) {
    return await this.prisma.comment.findUnique({
      where: { id },
      include: {
        goal: true,
        user: {
          omit: { password: true, email: true },
          include: { Profile: true },
        },
      },
    });
  }

  async editComment(
    id: string,
    data: Partial<Pick<CommentInput, "content" | "userId">>
  ) {
    return await this.prisma.comment.update({
      where: { id, userId: data.userId },
      data: { content: data.content },
      include: {
        goal: true,
        user: {
          omit: { password: true, email: true },
          include: { Profile: true },
        },
      },
    });
  }

  async removeComment(id: string, userId: string) {
    return await this.prisma.comment.delete({ where: { id } });
  }
}
