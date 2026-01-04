/*
  Warnings:

  - Made the column `assigned_to` on table `disciplines` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."disciplines" DROP CONSTRAINT "disciplines_assigned_to_fkey";

-- AlterTable
ALTER TABLE "public"."disciplines" ALTER COLUMN "assigned_to" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."disciplines" ADD CONSTRAINT "disciplines_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "public"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
