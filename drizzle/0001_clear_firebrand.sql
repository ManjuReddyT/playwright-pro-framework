CREATE TABLE `test_artifacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`result_id` int NOT NULL,
	`type` enum('screenshot','video','trace','log','html') NOT NULL,
	`file_name` varchar(255) NOT NULL,
	`file_key` varchar(512) NOT NULL,
	`url` text NOT NULL,
	`file_size` int NOT NULL DEFAULT 0,
	`mime_type` varchar(100),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `test_artifacts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `test_configurations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`suite` varchar(255) NOT NULL,
	`browsers` varchar(255) NOT NULL,
	`environment` varchar(50) NOT NULL,
	`workers` int NOT NULL DEFAULT 4,
	`retries` int NOT NULL DEFAULT 1,
	`timeout` int NOT NULL DEFAULT 30000,
	`headless` boolean NOT NULL DEFAULT true,
	`config` json,
	`is_default` boolean NOT NULL DEFAULT false,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `test_configurations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `test_logs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`result_id` int NOT NULL,
	`level` enum('debug','info','warn','error') NOT NULL DEFAULT 'info',
	`message` text NOT NULL,
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	`context` json,
	CONSTRAINT `test_logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `test_results` (
	`id` int AUTO_INCREMENT NOT NULL,
	`run_id` int NOT NULL,
	`test_name` varchar(255) NOT NULL,
	`test_file` varchar(255) NOT NULL,
	`status` enum('passed','failed','skipped','timeout') NOT NULL,
	`duration` int NOT NULL DEFAULT 0,
	`error_message` text,
	`error_stack` text,
	`retries` int NOT NULL DEFAULT 0,
	`tags` varchar(255),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `test_results_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `test_runs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`suite` varchar(255) NOT NULL,
	`browser` enum('chromium','firefox','webkit','mobile-chrome','mobile-safari') NOT NULL DEFAULT 'chromium',
	`environment` varchar(50) NOT NULL DEFAULT 'staging',
	`status` enum('passed','failed','in-progress','cancelled') NOT NULL,
	`total_tests` int NOT NULL DEFAULT 0,
	`passed_tests` int NOT NULL DEFAULT 0,
	`failed_tests` int NOT NULL DEFAULT 0,
	`skipped_tests` int NOT NULL DEFAULT 0,
	`duration` int NOT NULL DEFAULT 0,
	`start_time` timestamp NOT NULL,
	`end_time` timestamp,
	`pass_rate` decimal(5,2) DEFAULT '0.00',
	`metadata` json,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `test_runs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `test_statistics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`date` timestamp NOT NULL,
	`total_runs` int NOT NULL DEFAULT 0,
	`total_tests` int NOT NULL DEFAULT 0,
	`passed_tests` int NOT NULL DEFAULT 0,
	`failed_tests` int NOT NULL DEFAULT 0,
	`avg_pass_rate` decimal(5,2) DEFAULT '0.00',
	`avg_duration` int NOT NULL DEFAULT 0,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `test_statistics_id` PRIMARY KEY(`id`)
);
