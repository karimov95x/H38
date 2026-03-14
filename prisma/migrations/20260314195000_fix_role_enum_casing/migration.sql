-- Rename Role enum variants to match Prisma schema casing without data loss
ALTER TYPE "Role" RENAME VALUE 'user' TO 'USER';
ALTER TYPE "Role" RENAME VALUE 'admin' TO 'ADMIN';

-- Align default value with new enum variant
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'USER';
