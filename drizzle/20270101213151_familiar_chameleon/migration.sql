CREATE TABLE `playlist` (
	`id` bigint unsigned PRIMARY KEY,
	`name` varchar(255) NOT NULL,
	`room_id` bigint unsigned NOT NULL,
	`created_by` varchar(36),
	`created_at` timestamp(3) NOT NULL DEFAULT (now()),
	`updated_at` timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `playlist_file` (
	`playlist_id` bigint unsigned NOT NULL,
	`room_file_id` bigint unsigned NOT NULL,
	CONSTRAINT PRIMARY KEY(`playlist_id`,`room_file_id`)
);
--> statement-breakpoint
CREATE TABLE `room_file` (
	`id` bigint unsigned PRIMARY KEY,
	`room_id` bigint unsigned NOT NULL,
	`name` varchar(255) NOT NULL,
	`file_path` varchar(512),
	`type` enum('folder','file') NOT NULL,
	`mime` varchar(255),
	`parent_id` bigint unsigned,
	`created_by` varchar(36),
	`created_at` timestamp(3) NOT NULL DEFAULT (now()),
	`updated_at` timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `room` (
	`id` bigint unsigned PRIMARY KEY,
	`image` varchar(512),
	`name` varchar(255) NOT NULL,
	`description` longtext,
	`created_by` varchar(36),
	`created_at` timestamp(3) NOT NULL DEFAULT (now()),
	`updated_at` timestamp(3) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `room_user` (
	`user_id` varchar(36) NOT NULL,
	`room_id` bigint unsigned NOT NULL,
	`user_permission` enum('admin','player') NOT NULL,
	`is_default` boolean DEFAULT false,
	CONSTRAINT PRIMARY KEY(`user_id`,`room_id`)
);
--> statement-breakpoint
ALTER TABLE `user` ADD `username` varchar(255);--> statement-breakpoint
CREATE UNIQUE INDEX `username_unique` ON `user` (`username`);--> statement-breakpoint
ALTER TABLE `playlist` ADD CONSTRAINT `playlist_room_id_room_id_fkey` FOREIGN KEY (`room_id`) REFERENCES `room`(`id`);--> statement-breakpoint
ALTER TABLE `playlist` ADD CONSTRAINT `playlist_created_by_user_id_fkey` FOREIGN KEY (`created_by`) REFERENCES `user`(`id`);--> statement-breakpoint
ALTER TABLE `playlist_file` ADD CONSTRAINT `playlist_file_playlist_id_playlist_id_fkey` FOREIGN KEY (`playlist_id`) REFERENCES `playlist`(`id`);--> statement-breakpoint
ALTER TABLE `playlist_file` ADD CONSTRAINT `playlist_file_room_file_id_room_file_id_fkey` FOREIGN KEY (`room_file_id`) REFERENCES `room_file`(`id`);--> statement-breakpoint
ALTER TABLE `room_file` ADD CONSTRAINT `room_file_room_id_room_id_fkey` FOREIGN KEY (`room_id`) REFERENCES `room`(`id`);--> statement-breakpoint
ALTER TABLE `room_file` ADD CONSTRAINT `room_file_parent_id_room_file_id_fkey` FOREIGN KEY (`parent_id`) REFERENCES `room_file`(`id`);--> statement-breakpoint
ALTER TABLE `room_file` ADD CONSTRAINT `room_file_created_by_user_id_fkey` FOREIGN KEY (`created_by`) REFERENCES `user`(`id`);--> statement-breakpoint
ALTER TABLE `room` ADD CONSTRAINT `room_created_by_user_id_fkey` FOREIGN KEY (`created_by`) REFERENCES `user`(`id`);--> statement-breakpoint
ALTER TABLE `room_user` ADD CONSTRAINT `room_user_user_id_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `user`(`id`);--> statement-breakpoint
ALTER TABLE `room_user` ADD CONSTRAINT `room_user_room_id_room_id_fkey` FOREIGN KEY (`room_id`) REFERENCES `room`(`id`);