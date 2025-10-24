/*
  Warnings:

  - You are about to drop the column `userId` on the `Achievement` table. All the data in the column will be lost.
  - You are about to drop the column `categoryId` on the `Category` table. All the data in the column will be lost.
  - You are about to alter the column `progress` on the `Goal` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(10,2)`.
  - You are about to drop the column `isDone` on the `Milestone` table. All the data in the column will be lost.
  - You are about to drop the column `isDone` on the `Todo` table. All the data in the column will be lost.
  - You are about to drop the `ThreeSteps` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `updatedAt` to the `Comment` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Achievement" DROP CONSTRAINT "Achievement_userId_fkey";

-- DropForeignKey
ALTER TABLE "Category" DROP CONSTRAINT "Category_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "NextThreeSteps" DROP CONSTRAINT "NextThreeSteps_completedById_fkey";

-- DropForeignKey
ALTER TABLE "ThreeSteps" DROP CONSTRAINT "ThreeSteps_nextThreeStepsId_fkey";

-- DropForeignKey
ALTER TABLE "ThreeSteps" DROP CONSTRAINT "ThreeSteps_todoId_fkey";

-- AlterTable
ALTER TABLE "Achievement" DROP COLUMN "userId",
ADD COLUMN     "icon" TEXT;

-- AlterTable
ALTER TABLE "Category" DROP COLUMN "categoryId",
ADD COLUMN     "subCategoryId" TEXT;

-- AlterTable
ALTER TABLE "Collaboration" ALTER COLUMN "role" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Comment" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Goal" ALTER COLUMN "progress" SET DATA TYPE DECIMAL(10,2);

-- AlterTable
ALTER TABLE "Milestone" DROP COLUMN "isDone",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "isCompleted" BOOLEAN DEFAULT false,
ALTER COLUMN "completedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "NextThreeSteps" ALTER COLUMN "description" DROP NOT NULL,
ALTER COLUMN "completedById" DROP NOT NULL,
ALTER COLUMN "isCompleted" DROP NOT NULL,
ALTER COLUMN "completedAt" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Streak" ADD COLUMN     "isActive" BOOLEAN DEFAULT true;

-- AlterTable
ALTER TABLE "Todo" DROP COLUMN "isDone",
ADD COLUMN     "isCompleted" BOOLEAN DEFAULT false,
ADD COLUMN     "nextThreeStepsId" TEXT;

-- DropTable
DROP TABLE "ThreeSteps";

-- CreateTable
CREATE TABLE "UserAchievement" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "achievementId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UserAchievement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserAchievement_userId_achievementId_key" ON "UserAchievement"("userId", "achievementId");

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_subCategoryId_fkey" FOREIGN KEY ("subCategoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Todo" ADD CONSTRAINT "Todo_nextThreeStepsId_fkey" FOREIGN KEY ("nextThreeStepsId") REFERENCES "NextThreeSteps"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NextThreeSteps" ADD CONSTRAINT "NextThreeSteps_completedById_fkey" FOREIGN KEY ("completedById") REFERENCES "Collaboration"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAchievement" ADD CONSTRAINT "UserAchievement_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAchievement" ADD CONSTRAINT "UserAchievement_achievementId_fkey" FOREIGN KEY ("achievementId") REFERENCES "Achievement"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
