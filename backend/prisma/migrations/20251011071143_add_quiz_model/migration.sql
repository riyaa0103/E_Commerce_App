/*
  Warnings:

  - You are about to drop the column `videoUrl` on the `lesson` table. All the data in the column will be lost.
  - You are about to drop the column `courseId` on the `quiz` table. All the data in the column will be lost.
  - You are about to alter the column `answer` on the `quiz` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.
  - Added the required column `lessonId` to the `Quiz` table without a default value. This is not possible if the table is not empty.
  - Added the required column `options` to the `Quiz` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `quiz` DROP FOREIGN KEY `Quiz_courseId_fkey`;

-- DropIndex
DROP INDEX `Quiz_courseId_fkey` ON `quiz`;

-- AlterTable
ALTER TABLE `lesson` DROP COLUMN `videoUrl`,
    MODIFY `content` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `quiz` DROP COLUMN `courseId`,
    ADD COLUMN `lessonId` INTEGER NOT NULL,
    ADD COLUMN `options` JSON NOT NULL,
    MODIFY `answer` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `Quiz` ADD CONSTRAINT `Quiz_lessonId_fkey` FOREIGN KEY (`lessonId`) REFERENCES `Lesson`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
