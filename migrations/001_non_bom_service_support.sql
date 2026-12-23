-- ============================================================================
-- Migration: 001_non_bom_service_support.sql
-- Purpose  : Support Work-Description-only entries in BOM Management & Planning
--            (/progress-and-work) alongside existing BOM entries.
-- Flag     : is_it_work_description (0 = No / BOM [default], 1 = Yes / Work Description Only)
-- Target   : MySQL 8.0 / MariaDB (run BEFORE deploying backend changes)
-- ============================================================================

ALTER TABLE `tx_project_details_with_estimation`
  ADD COLUMN `is_it_work_description` TINYINT(1) NOT NULL DEFAULT 0 AFTER `bom_id`,
  ADD COLUMN `project_work_description_id` BIGINT(20) UNSIGNED NULL DEFAULT NULL AFTER `billing_id`,
  MODIFY COLUMN `bom_id` INT(11) NULL DEFAULT NULL,
  MODIFY COLUMN `rep_task` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  ADD INDEX `idx_est_proj_site_flag` (`project_id`, `site_id`, `is_it_work_description`),
  ADD INDEX `idx_est_pwd` (`project_work_description_id`);
