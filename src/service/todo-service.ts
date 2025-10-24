export class TodoService {
  private prisma;
  private include = {
    _count: { select: { ThreeSteps: true } },
    completedBy: {
      include: { user: { omit: { password: true, email: true } } },
    },
    createdBy: {
      include: { user: { omit: { password: true, email: true } } },
    },
    ThreeSteps: { include: { nextThreeSteps: true } },
    goal: {
      include: {
        _count: {
          select: { todos: true, nextSteps: true, collaborators: true },
        },
        todos: true,
        owner: { omit: { password: true, email: true } },
        collaborators: { include: { user: { omit: { password: false } } } },
      },
    },
  };

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async addTodo(data: Omit<TodoInput, "completedById">[]) {
    return await this.prisma.todo.createManyAndReturn({
      data,
      include: this.include,
    });
  }

  async fetchAllGoalTodo(goalId: string, ownerId: string) {
    return await this.prisma.todo.findMany({
      where: {
        goalId,
        goal: {
          OR: [
            { ownerId },
            { collaborators: { some: { userId: ownerId } } },
            {
              OR: [
                { privacy: "PUBLIC" },
                {
                  AND: [
                    { privacy: "FRIENDS_ONLY" },
                    {
                      owner: {
                        followers: {
                          some: {
                            AND: [
                              { followerId: ownerId },
                              { followingId: ownerId },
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
      },
      include: this.include,
    });
  }

  async fetchTodoById(todoId: string, ownerId: string) {
    return await this.prisma.todo.findUnique({
      where: {
        id: todoId,
        goal: {
          OR: [
            { ownerId },
            { collaborators: { some: { userId: ownerId } } },
            {
              OR: [
                { privacy: "PUBLIC" },
                {
                  AND: [
                    { privacy: "FRIENDS_ONLY" },
                    {
                      owner: {
                        followers: {
                          some: {
                            AND: [
                              { followerId: ownerId },
                              { followingId: ownerId },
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
      },
      include: this.include,
    });
  }

  async editTodoById(id: string, userId: string, data: Partial<TodoInput>) {
    return await this.prisma.todo.update({
      data,
      where: {
        id,
        OR: [
          { goal: { collaborators: { some: { userId, role: "OWNER" } } } },
          { creatorId: userId },
        ],
      },
    });
  }

  async removeTodoById(id: string, userId: string) {
    return await this.prisma.todo.delete({
      where: {
        id,
        OR: [
          { goal: { collaborators: { some: { userId, role: "OWNER" } } } },
          { creatorId: userId },
        ],
      },
    });
  }

  //   async deleteTask(taskId: string) {
  //     return await this.prisma.task.delete({
  //       where: { id: taskId },
  //     });
  //   }
}
