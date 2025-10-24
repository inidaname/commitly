/*
  Warnings:

  - You are about to drop the column `notes` on the `Updates` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Updates" DROP COLUMN "notes",
ADD COLUMN     "note" TEXT;
