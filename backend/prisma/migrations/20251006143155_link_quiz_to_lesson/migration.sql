/*
  Warnings:

  - You are about to alter the column `answer` on the `quiz` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.
  - Added the required column `options` to the `Quiz` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `quiz` ADD COLUMN `options` JSON NOT NULL,
    MODIFY `answer` INTEGER NOT NULL;
