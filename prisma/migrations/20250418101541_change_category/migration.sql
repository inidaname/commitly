/*
  Warnings:

  - You are about to drop the column `goalId` on the `GoalCategory` table. All the data in the column will be lost.
  - Added the required column `golaId` to the `GoalCategory` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Category" DROP CONSTRAINT "Category_subCategoryId_fkey";

-- DropForeignKey
ALTER TABLE "GoalCategory" DROP CONSTRAINT "GoalCategory_categoryId_fkey";

-- DropForeignKey
ALTER TABLE "GoalCategory" DROP CONSTRAINT "GoalCategory_goalId_fkey";

-- DropIndex
DROP INDEX "GoalCategory_goalId_categoryId_key";

-- AlterTable
ALTER TABLE "Goal" ADD COLUMN     "categoryId" TEXT;

-- AlterTable
ALTER TABLE "GoalCategory" DROP COLUMN "goalId",
ADD COLUMN     "golaId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Goal" ADD CONSTRAINT "Goal_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;
