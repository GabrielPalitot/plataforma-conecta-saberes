-- AlterTable
ALTER TABLE "public"."users" ADD COLUMN     "activation_token" TEXT,
ADD COLUMN     "email_verified_at" TIMESTAMP(3);
