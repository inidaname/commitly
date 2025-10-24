import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");
  const password = await bcrypt.hash("password@123", 10);

  // Create users with profiles
  const user1 = await prisma.user.create({
    data: {
      username: "inidaname",
      email: "saniyhassan@gmail.com",
      password,
      totalPoint: 120,
      Profile: {
        create: {
          fullName: "Hassan Sani",
          avatarUrl: "https://example.com/avatar1.png",
          bio: "Dev, dreamer, doer.",
          location: "Abuja",
          website: "https://github.com/inidaname",
        },
      },
    },
  });

  const user2 = await prisma.user.create({
    data: {
      username: "janedoe",
      email: "jane@example.com",
      password,
      totalPoint: 230,
      Profile: {
        create: {
          fullName: "Jane Doe",
          avatarUrl: "https://example.com/avatar2.png",
          bio: "Techie and lifelong learner.",
          location: "Lagos",
          website: "https://janedoe.dev",
        },
      },
    },
  });

  // Create a goal for user1
  const goal = await prisma.goal.create({
    data: {
      title: "Launch My Side Project",
      description: "Build and deploy my personal SaaS product",
      ownerId: user1.id,
      privacy: "PUBLIC",
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
      status: "IN_PROGRESS",
    },
  });

  // Create a collaboration (user2 joins user1's goal)
  const collab = await prisma.collaboration.create({
    data: {
      userId: user2.id,
      goalId: goal.id,
      role: "MEMBER",
    },
  });

  // Create a todo and milestone
  await prisma.todo.create({
    data: {
      goalId: goal.id,
      title: "Design UI",
      creatorId: collab.id,
    },
  });

  await prisma.milestone.create({
    data: {
      goalId: goal.id,
      title: "MVP Ready",
      creatorId: collab.id,
    },
  });

  // Comments
  await prisma.comment.create({
    data: {
      goalId: goal.id,
      userId: user2.id,
      content: "Looking great so far!",
    },
  });

  // Reaction
  await prisma.reaction.create({
    data: {
      goalId: goal.id,
      userId: user2.id,
      type: "INSPIRE",
    },
  });

  // AI Suggestion
  await prisma.aISuggestion.create({
    data: {
      goalId: goal.id,
      content: "Start by validating the idea with surveys.",
    },
  });

  // Celebration
  await prisma.celebration.create({
    data: {
      goalId: goal.id,
      userId: user1.id,
      type: "COMMUNITY_RECOGNITION",
    },
  });

  // Achievement
  const achievement = await prisma.achievement.create({
    data: {
      title: "First Goal Created",
      description: "You just created your first goal!",
    },
  });

  await prisma.userAchievement.create({
    data: {
      achievementId: achievement.id,
      userId: user1.id,
    },
  });

  // Streak
  await prisma.streak.create({
    data: {
      userId: user1.id,
      daysCount: 7,
    },
  });

  // Points
  await prisma.points.create({
    data: {
      userId: user1.id,
      totalPoints: 120,
    },
  });

  // Password token
  await prisma.passwordToken.create({
    data: {
      userId: user1.id,
      token: "reset-token-xyz",
      status: "Active",
      expiresAt: new Date(Date.now() + 3600 * 1000),
    },
  });

  console.log("✅ Seeded all main models.");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
