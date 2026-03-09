-- Convert primary/foreign key columns from INTEGER to TEXT
-- to match Prisma schema where IDs are String

-- Drop foreign keys first
ALTER TABLE "Task" DROP CONSTRAINT IF EXISTS "Task_boardId_fkey";
ALTER TABLE "Task" DROP CONSTRAINT IF EXISTS "Task_userId_fkey";

-- Convert primary keys
ALTER TABLE "User"
  ALTER COLUMN "id" TYPE TEXT USING "id"::text;

ALTER TABLE "Board"
  ALTER COLUMN "id" TYPE TEXT USING "id"::text;

ALTER TABLE "Task"
  ALTER COLUMN "id" TYPE TEXT USING "id"::text;

-- Convert foreign keys
ALTER TABLE "Task"
  ALTER COLUMN "boardId" TYPE TEXT USING "boardId"::text,
  ALTER COLUMN "userId" TYPE TEXT USING "userId"::text;

-- Recreate foreign keys
ALTER TABLE "Task"
  ADD CONSTRAINT "Task_boardId_fkey"
    FOREIGN KEY ("boardId") REFERENCES "Board"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Task"
  ADD CONSTRAINT "Task_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
