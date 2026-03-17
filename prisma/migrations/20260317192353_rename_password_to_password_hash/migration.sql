-- Rename password column to passwordHash
ALTER TABLE "User" RENAME COLUMN "password" TO "passwordHash";
