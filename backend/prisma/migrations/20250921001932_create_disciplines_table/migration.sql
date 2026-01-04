-- CreateTable
CREATE TABLE "public"."disciplines" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "discipline_code" TEXT NOT NULL,
    "course_id" TEXT NOT NULL,
    "professor_responsible" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "disciplines_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "disciplines_discipline_code_key" ON "public"."disciplines"("discipline_code");

-- AddForeignKey
ALTER TABLE "public"."disciplines" ADD CONSTRAINT "disciplines_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."disciplines" ADD CONSTRAINT "disciplines_professor_responsible_fkey" FOREIGN KEY ("professor_responsible") REFERENCES "public"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
