-- AlterTable
ALTER TABLE "Milestone" ADD COLUMN     "updatesId" TEXT;

-- AlterTable
ALTER TABLE "Todo" ADD COLUMN     "updatesId" TEXT;

-- CreateTable
CREATE TABLE "Updates" (
    "id" TEXT NOT NULL,
    "previousProgress" DECIMAL(3,2) DEFAULT 0,
    "newProgress" DECIMAL(3,2) DEFAULT 0,
    "notes" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Updates_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Milestone" ADD CONSTRAINT "Milestone_updatesId_fkey" FOREIGN KEY ("updatesId") REFERENCES "Updates"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Todo" ADD CONSTRAINT "Todo_updatesId_fkey" FOREIGN KEY ("updatesId") REFERENCES "Updates"("id") ON DELETE SET NULL ON UPDATE CASCADE;
