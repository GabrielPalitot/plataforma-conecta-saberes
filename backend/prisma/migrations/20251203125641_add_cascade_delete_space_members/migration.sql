-- DropForeignKey
ALTER TABLE "public"."space_members" DROP CONSTRAINT "space_members_space_id_fkey";

-- AddForeignKey
ALTER TABLE "public"."space_members" ADD CONSTRAINT "space_members_space_id_fkey" FOREIGN KEY ("space_id") REFERENCES "public"."collaboration_spaces"("id") ON DELETE CASCADE ON UPDATE CASCADE;
