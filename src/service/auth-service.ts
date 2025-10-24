export class AuthService {
  private prisma;

  constructor(prisma: PrismaClientType) {
    this.prisma = prisma;
  }

  async createUserAccount(data: UserInput) {
    return await this.prisma.user.create({ data });
  }

  async getLoginUser(detail: string) {
    return await this.prisma.user.findFirst({
      where: { OR: [{ email: detail }, { username: detail }, { id: detail }] },
      omit: { password: false },
    });
  }

  async getAuthUser(id: string) {
    return await this.prisma.user.findUnique({
      where: { id },
      select: {
        _count: true,
        email: true,
        id: true,
        // name: true,
        updatedAt: true,
        createdAt: true,
      },
    });
  }

  async startForgotPassword(userId: string, token: string) {
    return await this.prisma.passwordToken.create({
      data: {
        userId,
        token,
        expiresAt: new Date(Date.now() + 3600000 * 3),
        status: "Active",
      },
    });
  }

  async getPasswordToken(token: string) {
    const passwordToken = await this.prisma.passwordToken.findFirst({
      where: { token, status: "Active" },
      include: { User: true },
    });
    const now = new Date();

    if (passwordToken && passwordToken.expiresAt < now) {
      await this.updatePasswordToken(passwordToken.id, "Expired");
      return null;
    }

    return passwordToken;
  }

  async updatePasswordToken(
    passwordId: string,
    status: PasswordTokenEnum = "Used"
  ) {
    const passwordToken = await this.prisma.passwordToken.update({
      where: { id: passwordId },
      data: { status },
    });

    return passwordToken;
  }

  async updateUserPassword(userId: string, password: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { password },
    });
  }
}
