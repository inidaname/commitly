/*
  Warnings:

  - You are about to drop the column `previousProgress` on the `Updates` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Updates" DROP COLUMN "previousProgress",
ADD COLUMN     "oldProgress" DECIMAL(3,2) DEFAULT 0;
