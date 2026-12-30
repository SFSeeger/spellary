ALTER TABLE `user` ADD `username` varchar(255) NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `username_unique` ON `user` (`username`);