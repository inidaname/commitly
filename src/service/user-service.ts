export class UserService {
  private prisma;
  // private include;

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async updateUserDetail(data: ProfileInput, id: string) {
    return await this.prisma.user.update({
      where: { id },
      data: { Profile: { upsert: { update: data, create: data } } },
      omit: { password: true },
      include: {
        _count: true,
        UserAchievement: {
          take: 3,
          orderBy: { createdAt: "asc" },
          include: { achievement: true },
        },
        celebrations: {
          include: { goal: true },
          take: 3,
          orderBy: { createdAt: "asc" },
        },
        collaborations: {
          include: { goal: true },
          take: 3,
          orderBy: { createdAt: "asc" },
        },
        goals: { take: 3, orderBy: { createdAt: "asc" } },
        passwordTokens: false,
        points: { take: 1, orderBy: { createdAt: "asc" } },
        streaks: { take: 1, orderBy: { lastUpdated: "asc" } },
        Profile: true,
      },
    });
  }

  async getUserDetails(id: string) {
    return await this.prisma.user.findUnique({
      where: { id },
      include: {
        _count: true,
        UserAchievement: {
          take: 3,
          orderBy: { createdAt: "asc" },
          include: { achievement: true },
        },
        celebrations: {
          include: { goal: true },
          take: 3,
          orderBy: { createdAt: "asc" },
        },
        collaborations: {
          include: { goal: true },
          take: 3,
          orderBy: { createdAt: "asc" },
        },
        goals: { take: 3, orderBy: { createdAt: "asc" } },
        passwordTokens: false,
        points: { take: 1, orderBy: { createdAt: "asc" } },
        streaks: { take: 1, orderBy: { lastUpdated: "asc" } },
        Profile: true,
      },
      omit: { password: true },
    });
  }

  // Authenticated user follow a user by ID
  async followUserById(userId: string, authUserId: string) {
    if (userId === authUserId) {
      throw {
        message: "You cannot follow yourself.",
        status: "error",
        statusCode: 400,
      };
    }

    const existingFollow = await this.prisma.follower.findFirst({
      where: {
        followerId: authUserId,
        followingId: userId,
      },
    });

    if (existingFollow) {
      throw {
        message: "You are already following this user.",
        status: "error",
        statusCode: 400,
      };
    }

    return await this.prisma.follower.create({
      data: {
        followerId: userId,
        followingId: authUserId,
      },
      include: {
        follower: { omit: { password: true, email: true } },
        following: { omit: { password: true, email: true } },
      },
    });
  }

  async checkfollow(userId: string, authUserId: string) {
    const [isFollowing, isFollowedBy] = await Promise.all([
      this.prisma.follower.findFirst({
        where: { followerId: userId, followingId: authUserId },
      }),
      this.prisma.follower.findFirst({
        where: { followerId: authUserId, followingId: userId },
      }),
    ]);

    const followStatus = {
      isFollowing: !!isFollowing,
      isFollowedBy: !!isFollowedBy,
      isMutual: !!isFollowing && !!isFollowedBy,
    };

    return followStatus;
  }

  async unfollowUser(followId: string) {
    return await this.prisma.follower.delete({
      where: {
        id: followId,
      },
      include: {
        follower: { omit: { password: true } },
        following: { omit: { password: true } },
      },
    });
  }

  async fetchPopularUsers() {
    return await this.prisma.user.findMany({
      include: { Profile: true, _count: { select: { followers: true } } },
      omit: { password: true, email: true },
      orderBy: { followers: { _count: "desc" } },
      skip: 0,
      take: 5,
    });
  }
}
