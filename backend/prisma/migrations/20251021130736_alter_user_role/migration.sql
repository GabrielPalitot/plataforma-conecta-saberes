/*
  Warnings:

  - You are about to drop the column `status` on the `users` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "public"."UserRole" AS ENUM ('STUDENT', 'PROFESSOR', 'ADMIN');

-- AlterTable
ALTER TABLE "public"."users" DROP COLUMN "status",
ADD COLUMN     "role" "public"."UserRole" NOT NULL DEFAULT 'STUDENT';

-- DropEnum
DROP TYPE "public"."UserStatus";
