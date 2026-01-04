/*
  Warnings:

  - You are about to drop the column `professor_responsible` on the `disciplines` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."disciplines" DROP CONSTRAINT "disciplines_professor_responsible_fkey";

-- AlterTable
ALTER TABLE "public"."disciplines" DROP COLUMN "professor_responsible",
ADD COLUMN     "assigned_to" TEXT;

-- AddForeignKey
ALTER TABLE "public"."disciplines" ADD CONSTRAINT "disciplines_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "public"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
