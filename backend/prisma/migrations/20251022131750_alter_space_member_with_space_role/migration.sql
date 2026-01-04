-- CreateEnum
CREATE TYPE "public"."SpaceMemberRole" AS ENUM ('PARTICIPANT', 'MODERATOR', 'OWNER');

-- AlterTable
ALTER TABLE "public"."space_members" ADD COLUMN     "space_role" "public"."SpaceMemberRole" NOT NULL DEFAULT 'PARTICIPANT';
