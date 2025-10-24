/*
  Warnings:

  - You are about to drop the column `updatesId` on the `Milestone` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Milestone" DROP CONSTRAINT "Milestone_updatesId_fkey";

-- AlterTable
ALTER TABLE "Milestone" DROP COLUMN "updatesId";

-- CreateTable
CREATE TABLE "MilestoneUpdates" (
    "id" TEXT NOT NULL,
    "updatesId" TEXT NOT NULL,
    "milestoneId" TEXT NOT NULL,

    CONSTRAINT "MilestoneUpdates_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "MilestoneUpdates" ADD CONSTRAINT "MilestoneUpdates_updatesId_fkey" FOREIGN KEY ("updatesId") REFERENCES "Updates"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MilestoneUpdates" ADD CONSTRAINT "MilestoneUpdates_milestoneId_fkey" FOREIGN KEY ("milestoneId") REFERENCES "Milestone"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
