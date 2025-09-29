-- DropForeignKey
ALTER TABLE "public"."Article" DROP CONSTRAINT "Article_profileId_fkey";

-- DropForeignKey
ALTER TABLE "public"."CompetitionParticipation" DROP CONSTRAINT "CompetitionParticipation_competitionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."CompetitionParticipation" DROP CONSTRAINT "CompetitionParticipation_profileId_fkey";

-- DropForeignKey
ALTER TABLE "public"."DOIRecord" DROP CONSTRAINT "DOIRecord_profileId_fkey";

-- DropForeignKey
ALTER TABLE "public"."GrantApplication" DROP CONSTRAINT "GrantApplication_grantId_fkey";

-- DropForeignKey
ALTER TABLE "public"."GrantApplication" DROP CONSTRAINT "GrantApplication_profileId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Profile" DROP CONSTRAINT "Profile_userId_fkey";

-- AddForeignKey
ALTER TABLE "public"."Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Article" ADD CONSTRAINT "Article_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "public"."Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DOIRecord" ADD CONSTRAINT "DOIRecord_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "public"."Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GrantApplication" ADD CONSTRAINT "GrantApplication_grantId_fkey" FOREIGN KEY ("grantId") REFERENCES "public"."Grant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GrantApplication" ADD CONSTRAINT "GrantApplication_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "public"."Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CompetitionParticipation" ADD CONSTRAINT "CompetitionParticipation_competitionId_fkey" FOREIGN KEY ("competitionId") REFERENCES "public"."Competition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CompetitionParticipation" ADD CONSTRAINT "CompetitionParticipation_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "public"."Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
