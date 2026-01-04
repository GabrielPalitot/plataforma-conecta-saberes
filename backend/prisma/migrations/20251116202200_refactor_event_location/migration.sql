-- CreateEnum
CREATE TYPE "public"."EventType" AS ENUM ('ONLINE', 'IN_PERSON');

-- AlterTable
ALTER TABLE "public"."events" ADD COLUMN     "event_type" "public"."EventType" NOT NULL DEFAULT 'ONLINE';
