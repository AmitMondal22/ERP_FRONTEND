-- Migration 002: Support Work-Description-only (no-material) DPR rows in tx_work_progress
ALTER TABLE `tx_work_progress`
  ADD COLUMN `is_it_work_description` TINYINT(1) NOT NULL DEFAULT 0 AFTER `project_site_id`,
  ADD COLUMN `project_estimation_id` INT(11) NULL DEFAULT NULL AFTER `is_it_work_description`,
  ADD COLUMN `billing_id` INT(11) NULL DEFAULT NULL AFTER `project_estimation_id`,
  ADD COLUMN `project_work_description_id` BIGINT(20) UNSIGNED NULL DEFAULT NULL AFTER `billing_id`,
  MODIFY COLUMN `bom_id` INT(11) NULL DEFAULT NULL,
  MODIFY COLUMN `bom_progress_id` INT(11) NULL DEFAULT NULL,
  ADD COLUMN `service_work_details` TEXT NULL DEFAULT NULL AFTER `remarks`,
  MODIFY COLUMN `rep_task` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  ADD INDEX `idx_wp_proj_site_flag` (`project_id`, `project_site_id`, `is_it_work_description`),
  ADD INDEX `idx_wp_est` (`project_estimation_id`);
