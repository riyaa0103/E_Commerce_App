/*
  Warnings:

  - You are about to drop the column `lessonId` on the `quiz` table. All the data in the column will be lost.
  - You are about to drop the column `options` on the `quiz` table. All the data in the column will be lost.
  - Added the required column `courseId` to the `Quiz` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `quiz` DROP FOREIGN KEY `Quiz_lessonId_fkey`;

-- DropIndex
DROP INDEX `Quiz_lessonId_fkey` ON `quiz`;

-- AlterTable
ALTER TABLE `quiz` DROP COLUMN `lessonId`,
    DROP COLUMN `options`,
    ADD COLUMN `courseId` INTEGER NOT NULL,
    MODIFY `answer` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `Quiz` ADD CONSTRAINT `Quiz_courseId_fkey` FOREIGN KEY (`courseId`) REFERENCES `Course`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
