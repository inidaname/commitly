-- DropForeignKey
ALTER TABLE "Todo" DROP CONSTRAINT "Todo_goalId_fkey";

-- AlterTable
ALTER TABLE "Todo" ADD COLUMN     "milestoneId" TEXT,
ALTER COLUMN "goalId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Todo" ADD CONSTRAINT "Todo_goalId_fkey" FOREIGN KEY ("goalId") REFERENCES "Goal"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Todo" ADD CONSTRAINT "Todo_milestoneId_fkey" FOREIGN KEY ("milestoneId") REFERENCES "Milestone"("id") ON DELETE SET NULL ON UPDATE CASCADE;
