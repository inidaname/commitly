/*
  Warnings:

  - The values [Completion,Streak,Community Recognition] on the enum `CelebrationType` will be removed. If these variants are still used in the database, this will fail.
  - The values [In Progress,Completed,Abandoned] on the enum `GoalStatus` will be removed. If these variants are still used in the database, this will fail.
  - The values [Public,Private,Friends Only] on the enum `Privacy` will be removed. If these variants are still used in the database, this will fail.
  - The values [Like,Celebrate,Inspire] on the enum `ReactionType` will be removed. If these variants are still used in the database, this will fail.
  - The values [Owner,Member] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "CelebrationType_new" AS ENUM ('COMPLETION', 'STREAK', 'COMMUNITY_RECOGNITION');
ALTER TABLE "Celebration" ALTER COLUMN "type" TYPE "CelebrationType_new" USING ("type"::text::"CelebrationType_new");
ALTER TYPE "CelebrationType" RENAME TO "CelebrationType_old";
ALTER TYPE "CelebrationType_new" RENAME TO "CelebrationType";
DROP TYPE "CelebrationType_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "GoalStatus_new" AS ENUM ('IN_PROGRESS', 'COMPLETED', 'ABANDONED');
ALTER TABLE "Goal" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Goal" ALTER COLUMN "status" TYPE "GoalStatus_new" USING ("status"::text::"GoalStatus_new");
ALTER TYPE "GoalStatus" RENAME TO "GoalStatus_old";
ALTER TYPE "GoalStatus_new" RENAME TO "GoalStatus";
DROP TYPE "GoalStatus_old";
ALTER TABLE "Goal" ALTER COLUMN "status" SET DEFAULT 'IN_PROGRESS';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "Privacy_new" AS ENUM ('PUBLIC', 'PRIVATE', 'FRIENDS_ONLY');
ALTER TABLE "Goal" ALTER COLUMN "privacy" DROP DEFAULT;
ALTER TABLE "Goal" ALTER COLUMN "privacy" TYPE "Privacy_new" USING ("privacy"::text::"Privacy_new");
ALTER TYPE "Privacy" RENAME TO "Privacy_old";
ALTER TYPE "Privacy_new" RENAME TO "Privacy";
DROP TYPE "Privacy_old";
ALTER TABLE "Goal" ALTER COLUMN "privacy" SET DEFAULT 'PUBLIC';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "ReactionType_new" AS ENUM ('LIKE', 'CELEBRATE', 'INSPIRE');
ALTER TABLE "Reaction" ALTER COLUMN "type" TYPE "ReactionType_new" USING ("type"::text::"ReactionType_new");
ALTER TYPE "ReactionType" RENAME TO "ReactionType_old";
ALTER TYPE "ReactionType_new" RENAME TO "ReactionType";
DROP TYPE "ReactionType_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('OWNER', 'MEMBER');
ALTER TABLE "Collaboration" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "Collaboration" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "Role_old";
ALTER TABLE "Collaboration" ALTER COLUMN "role" SET DEFAULT 'MEMBER';
COMMIT;

-- AlterTable
ALTER TABLE "Collaboration" ALTER COLUMN "role" SET DEFAULT 'MEMBER';

-- AlterTable
ALTER TABLE "Goal" ALTER COLUMN "privacy" SET DEFAULT 'PUBLIC',
ALTER COLUMN "status" SET DEFAULT 'IN_PROGRESS';
