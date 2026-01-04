/*
  Warnings:

  - You are about to drop the column `created_by` on the `courses` table. All the data in the column will be lost.
  - Added the required column `creator_id` to the `courses` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."courses" DROP CONSTRAINT "courses_created_by_fkey";

-- AlterTable
ALTER TABLE "public"."courses" DROP COLUMN "created_by",
ADD COLUMN     "creator_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."courses" ADD CONSTRAINT "courses_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "public"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
