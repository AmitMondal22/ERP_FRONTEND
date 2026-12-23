// const dayjs = require("dayjs");
// const utc = require("dayjs/plugin/utc");
// dayjs.extend(utc);

// const { 
//   insertData, 
//   updateData, 
//   deleteData, 
//   selectData, 
//   selectOneData,
//   customSelectSqlQuery 
// } = require("../models/MasterModel");

// class ProjectEstimationController {

//   // ====================================================== 
//   // CREATE or UPDATE project_estimation
//   // ======================================================
//  createOrUpdateProjectEstimation = async (req, res) => {
//   try {
//     const {
//       project_id,
//       site_id,
//       bom_id,
//       bom_name,
//       rep_task
//     } = req.body;

//     if (!project_id || !site_id || !bom_id || !rep_task) {
//       return res.status(400).json({
//         success: false,
//         message: "project_id, site_id, bom_id & rep_task are required"
//       });
//     }

//     const timestamp = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

//     // Check if record already exists
//     const checkSql = `
//       SELECT *
//       FROM tx_project_details_with_estimation
//       WHERE project_id = ${project_id}
//       AND site_id = ${site_id}
//       AND bom_id = ${bom_id}
//     `;

//     const existing = await customSelectSqlQuery(checkSql, false);

//     // -------------------------------------------
//     // UPDATE CASE
//     // -------------------------------------------
//     if (existing) {
//       const setValues = {
//         bom_name,
//         rep_task,
//         updated_at: timestamp
//       };

//       const condition = `
//         project_id = ${project_id}
//         AND site_id = ${site_id}
//         AND bom_id = ${bom_id}
//       `;

//       await updateData("tx_project_details_with_estimation", setValues, condition);

//       return res.status(200).json({
//         success: true,
//         message: "Estimation updated successfully"
//       });
//     }

//     // -------------------------------------------
//     // CREATE CASE
//     // -------------------------------------------
//     const insertValues = {
//       project_id,
//       site_id,
//       bom_id,
//       bom_name,
//       rep_task,
//       created_by: req.user.id,
//       created_at: timestamp
//     };

//     await insertData("tx_project_details_with_estimation", insertValues);

//     return res.status(201).json({
//       success: true,
//       message: "Estimation created successfully"
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       success: false,
//       message: "Unable to create/update estimation"
//     });
//   }
// };


//   // ======================================================
//   // GET ONE by ID
//   // ======================================================
//   getProjectEstimation = async (req, res) => {
//     try {
//       const { id } = req.params;

//       const condition = `project_estimation_id = ${Number(id)}`;
//       const data = await selectOneData("tx_project_details_with_estimation", "*", condition);

//       return res.status(200).json({ success: true, data });

//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "Unable to fetch estimation"
//       });
//     }
//   };

//   // ======================================================
//   // GET ALL
//   // ======================================================
//   getAllProjectEstimations = async (req, res) => {
//     try {
//       const sql = `
//         SELECT t.*,
//           p.project_name,
//           s.site_name,
//           b.bom_name AS original_bom_name
//         FROM tx_project_details_with_estimation t
//         LEFT JOIN md_project p ON t.project_id = p.project_id
//         LEFT JOIN md_project_site s ON t.site_id = s.site_id
//         LEFT JOIN md_bom b ON t.bom_id = b.bom_id
//         ORDER BY t.project_estimation_id DESC
//       `;

//       const rows = await customSelectSqlQuery(sql);

//       return res.status(200).json({ success: true, data: rows });

//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "Unable to fetch estimation list"
//       });
//     }
//   };

//   // ======================================================
//   // DELETE
//   // ======================================================
//   deleteProjectEstimation = async (req, res) => {
//     try {
//       const { id } = req.params;

//       const condition = `project_estimation_id = ${Number(id)}`;
//       const deleted = await deleteData("tx_project_details_with_estimation", condition);

//       if (!deleted) {
//         return res.status(404).json({
//           success: false,
//           message: "Estimation not found"
//         });
//       }

//       return res.status(200).json({
//         success: true,
//         message: "Estimation deleted successfully"
//       });

//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "Unable to delete estimation"
//       });
//     }
//   };

//   // ======================================================
//   // FULL DETAILS WITH AGGREGATION (project/site/bom/progress/items)
//   // ======================================================
//   getAllBomFullDetails = async (req, res) => {
//     try {
//       const sql = `
//         SELECT 
//           t.project_estimation_id,
//           t.project_id,
//           p.project_name,
//           t.site_id,
//           s.project_site_name,

//           t.bom_id,
//           t.bom_name,
//           t.rep_task,

//           bp.bom_progress_id,
//           bp.bom_progress_name,

//           bi.bom_item_id,
//           bi.product_id,
//           bi.qty AS per_unit_qty,
//           bi.total_qty,

//           pr.product_name,
//           pr.product_type_id

//         FROM tx_project_details_with_estimation t
//         LEFT JOIN md_project p ON t.project_id = p.project_id
//         LEFT JOIN md_project_site s ON t.site_id = s.project_site_id

//         LEFT JOIN md_bom_progress bp ON t.bom_id = bp.bom_id
//         LEFT JOIN md_bom_item bi ON bp.bom_progress_id = bi.bom_progress_id 
//                                   AND t.bom_id = bi.bom_id
//         LEFT JOIN md_product pr ON bi.product_id = pr.product_id

//         ORDER BY t.project_estimation_id, bp.bom_progress_id, bi.bom_item_id
//       `;

//       const rows = await customSelectSqlQuery(sql);

//       const map = new Map();

//       for (const row of rows) {
//         // Root layer
//         if (!map.has(row.project_estimation_id)) {
//           map.set(row.project_estimation_id, {
//             project_estimation_id: row.project_estimation_id,
//             project_id: row.project_id,
//             project_name: row.project_name,
//             site_id: row.site_id,
//             site_name: row.site_name,
//             bom_id: row.bom_id,
//             bom_name: row.bom_name,
//             rep_task: row.rep_task,
//             progresses: new Map()
//           });
//         }

//         const est = map.get(row.project_estimation_id);

//         // Progress layer
//         if (row.bom_progress_id && !est.progresses.has(row.bom_progress_id)) {
//           est.progresses.set(row.bom_progress_id, {
//             bom_progress_id: row.bom_progress_id,
//             bom_progress_name: row.bom_progress_name,
//             items: []
//           });
//         }

//         // Items layer
//         if (row.bom_item_id) {
//           est.progresses.get(row.bom_progress_id).items.push({
//             bom_item_id: row.bom_item_id,
//             product_id: row.product_id,
//             qty: row.per_unit_qty,
//             total_qty: row.total_qty,
//             product: {
//               product_id: row.product_id,
//               product_name: row.product_name,
//               product_type_id: row.product_type_id
//             }
//           });
//         }
//       }

//       // Convert maps into arrays
//       const result = [];
//       for (const est of map.values()) {
//         est.progresses = Array.from(est.progresses.values());
//         result.push(est);
//       }

//       return res.status(200).json({
//         success: true,
//         data: result
//       });

//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "Unable to fetch full BOM estimation details"
//       });
//     }
//   };

// /////////////////////////////////////////////////////


// ///
//   getBomFullDetailsByProjectAndSite = async (req, res) => {
//   try {
//     const { project_id, project_site_id } = req.body;  

//     if (!project_id || !project_site_id) {
//       return res.status(400).json({
//         success: false,
//         message: "project_id and project_site_id are required"
//       });
//     }

//     const sql = `
//       SELECT 
//         t.project_estimation_id,
//         t.project_id,
//         p.project_name,
//         t.site_id,
//         s.project_site_name,

//         t.bom_id,
//         t.bom_name,
//         t.rep_task,

//         bp.bom_progress_id,
//         bp.bom_progress_name,

//         bi.bom_item_id,
//         bi.product_id,
//         bi.qty AS per_unit_qty,
//         bi.total_qty,

//         pr.product_name,
//         pr.product_type_id

//       FROM tx_project_details_with_estimation t
//       LEFT JOIN md_project p ON t.project_id = p.project_id
//       LEFT JOIN md_project_site s ON t.site_id = s.project_site_id

//       LEFT JOIN md_bom_progress bp ON t.bom_id = bp.bom_id
//       LEFT JOIN md_bom_item bi ON bp.bom_progress_id = bi.bom_progress_id 
//                                 AND t.bom_id = bi.bom_id
//       LEFT JOIN md_product pr ON bi.product_id = pr.product_id

//       WHERE t.project_id = ${project_id}
//         AND t.site_id = ${project_site_id}

//       ORDER BY t.project_estimation_id, bp.bom_progress_id, bi.bom_item_id
//     `;

//     const rows = await customSelectSqlQuery(sql);

//     const map = new Map();

//     for (const row of rows) {
//       if (!map.has(row.project_estimation_id)) {
//         map.set(row.project_estimation_id, {
//           project_estimation_id: row.project_estimation_id,
//           project_id: row.project_id,
//           project_name: row.project_name,
//           site_id: row.site_id,
//           site_name: row.project_site_name,
//           bom_id: row.bom_id,
//           bom_name: row.bom_name,
//           rep_task: row.rep_task,
//           progresses: new Map()
//         });
//       }

//       const est = map.get(row.project_estimation_id);

//       if (row.bom_progress_id && !est.progresses.has(row.bom_progress_id)) {
//         est.progresses.set(row.bom_progress_id, {
//           bom_progress_id: row.bom_progress_id,
//           bom_progress_name: row.bom_progress_name,
//           items: []
//         });
//       }

//       if (row.bom_item_id) {
//         est.progresses.get(row.bom_progress_id).items.push({
//           bom_item_id: row.bom_item_id,
//           product_id: row.product_id,
//           qty: row.per_unit_qty,
//           total_qty: row.total_qty,
//           product: {
//             product_id: row.product_id,
//             product_name: row.product_name,
//             product_type_id: row.product_type_id
//           }
//         });
//       }
//     }

//     const result = [];
//     for (const est of map.values()) {
//       est.progresses = Array.from(est.progresses.values());
//       result.push(est);
//     }

//     return res.status(200).json({
//       success: true,
//       data: result
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       success: false,
//       message: "Unable to fetch BOM estimation details"
//     });
//   }
// };
// ///

// }

// module.exports = new ProjectEstimationController();


///////////////////////////////////////////////////







const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
dayjs.extend(utc);

const connect = require("../DBConfig/db");
const {
  insertData,
  updateData,
  deleteData,
  selectData,
  selectOneData,
  customSelectSqlQuery,
  customSelectSqlQuery2
} = require("../models/MasterModel");

let estimationSchemaReady = false;
let estimationSchemaPromise = null;

async function ensureEstimationSchema() {
  if (estimationSchemaReady) return true;
  if (estimationSchemaPromise) return estimationSchemaPromise;

  estimationSchemaPromise = (async () => {
    let conn;
    let prevSqlMode = null;
    try {
      conn = await connect();
      const [cols] = await conn.query("SHOW COLUMNS FROM tx_project_details_with_estimation");
      const colMap = new Map(
        (cols || []).map((c) => [String(c.Field || "").toLowerCase(), c])
      );

      const bomIdCol = colMap.get("bom_id");
      const repTaskCol = colMap.get("rep_task");
      const needsColAlter =
        !colMap.has("is_it_work_description") ||
        !colMap.has("project_work_description_id") ||
        (bomIdCol && String(bomIdCol.Null || "").toUpperCase() === "NO") ||
        (repTaskCol && !String(repTaskCol.Type || "").toLowerCase().includes("decimal"));

      if (needsColAlter) {
        const [modeRows] = await conn.query("SELECT @@SESSION.sql_mode AS mode");
        prevSqlMode = modeRows?.[0]?.mode ?? null;
        if (prevSqlMode) {
          const relaxed = prevSqlMode
            .split(",")
            .filter(
              (m) =>
                !["NO_ZERO_DATE", "NO_ZERO_IN_DATE", "STRICT_TRANS_TABLES", "STRICT_ALL_TABLES"].includes(
                  m.trim().toUpperCase()
                )
            )
            .join(",");
          await conn.query("SET SESSION sql_mode = ?", [relaxed]);
        }
      }

      if (!colMap.has("is_it_work_description")) {
        try {
          await conn.query(
            "ALTER TABLE `tx_project_details_with_estimation` ADD COLUMN `is_it_work_description` TINYINT(1) NOT NULL DEFAULT 0 AFTER `bom_id`"
          );
        } catch (err) {
          if (err?.errno !== 1060) throw err;
        }
      }

      if (!colMap.has("project_work_description_id")) {
        try {
          await conn.query(
            "ALTER TABLE `tx_project_details_with_estimation` ADD COLUMN `project_work_description_id` BIGINT(20) UNSIGNED NULL DEFAULT NULL AFTER `billing_id`"
          );
        } catch (err) {
          if (err?.errno !== 1060) throw err;
        }
      }

      if (bomIdCol && String(bomIdCol.Null || "").toUpperCase() === "NO") {
        await conn.query(
          "ALTER TABLE `tx_project_details_with_estimation` MODIFY COLUMN `bom_id` INT(11) NULL DEFAULT NULL"
        );
      }

      if (repTaskCol && !String(repTaskCol.Type || "").toLowerCase().includes("decimal")) {
        try {
          await conn.query(
            "ALTER TABLE `tx_project_details_with_estimation` MODIFY COLUMN `rep_task` DECIMAL(12,2) NOT NULL DEFAULT 0.00"
          );
        } catch (err) {
          console.warn("ensureEstimationSchema rep_task modify notice:", err.message);
        }
      }

      const [indexes] = await conn.query("SHOW INDEX FROM tx_project_details_with_estimation");
      const indexNames = new Set((indexes || []).map((idx) => String(idx.Key_name || "")));

      if (!indexNames.has("idx_est_proj_site_flag")) {
        try {
          await conn.query(
            "ALTER TABLE `tx_project_details_with_estimation` ADD INDEX `idx_est_proj_site_flag` (`project_id`, `site_id`, `is_it_work_description`)"
          );
        } catch (err) {
          if (err?.errno !== 1061) throw err;
        }
      }

      if (!indexNames.has("idx_est_pwd")) {
        try {
          await conn.query(
            "ALTER TABLE `tx_project_details_with_estimation` ADD INDEX `idx_est_pwd` (`project_work_description_id`)"
          );
        } catch (err) {
          if (err?.errno !== 1061) throw err;
        }
      }

      estimationSchemaReady = true;
      return true;
    } catch (err) {
      console.error("ensureEstimationSchema error:", err.message);
      return false;
    } finally {
      if (conn) {
        if (prevSqlMode !== null) {
          try {
            await conn.query("SET SESSION sql_mode = ?", [prevSqlMode]);
          } catch (_) {
            // ignore sql_mode restore error before releasing connection
          }
        }
        await conn.end();
      }
      estimationSchemaPromise = null;
    }
  })();

  return estimationSchemaPromise;
}

class ProjectEstimationController {

  // ====================================================== 
  // CREATE or UPDATE project_estimation
  // ======================================================
  // createOrUpdateProjectEstimation = async (req, res) => {
  //   try {
  //     const {
  //       project_id,
  //       site_id,
  //       bom_id,
  //       bom_name,
  //       rep_task,
  //       billing_id
  //     } = req.body;

  //     if (!project_id || !site_id || !bom_id || !rep_task) {
  //       return res.status(400).json({
  //         success: false,
  //         message: "project_id, site_id, bom_id & rep_task are required"
  //       });
  //     }

  //     const timestamp = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

  //     const checkSql = `
  //       SELECT *
  //       FROM tx_project_details_with_estimation
  //       WHERE project_id = ${project_id}
  //       AND site_id = ${site_id}
  //       AND bom_id = ${bom_id}
  //     `;

  //     const existing = await customSelectSqlQuery(checkSql, false);

  //     if (existing) {
  //       const setValues = {
  //         bom_name,
  //         rep_task,
  //         updated_at: timestamp
  //       };

  //       if (billing_id !== undefined && billing_id !== null) {
  //         setValues.billing_id = billing_id;
  //       }

  //       const condition = `
  //         project_id = ${project_id}
  //         AND site_id = ${site_id}
  //         AND bom_id = ${bom_id}
  //       `;

  //       await updateData("tx_project_details_with_estimation", setValues, condition);

  //       return res.status(200).json({
  //         success: true,
  //         message: "Estimation updated successfully"
  //       });
  //     }

  //     const insertValues = {
  //       project_id,
  //       site_id,
  //       bom_id,
  //       bom_name,
  //       rep_task,
  //       created_by: req.user.id,
  //       created_at: timestamp
  //     };

  //     if (billing_id !== undefined && billing_id !== null) {
  //       insertValues.billing_id = billing_id;
  //     }

  //     await insertData("tx_project_details_with_estimation", insertValues);

  //     return res.status(201).json({
  //       success: true,
  //       message: "Estimation created successfully"
  //     });

  //   } catch (err) {
  //     console.error(err);
  //     return res.status(500).json({
  //       success: false,
  //       message: "Unable to create/update estimation"
  //     });
  //   }
  // };



  createOrUpdateProjectEstimation = async (req, res) => {
    try {
      await ensureEstimationSchema();

      const {
        project_id,
        site_id,
        bom_id,
        bom_name,
        rep_task,
        billing_id,
        is_it_work_description = 0,
        project_work_description_id = null,

        bom_price,
        bom_unit,
        bom_value_unit
      } = req.body;

      const isWorkDescFlag =
        is_it_work_description === true ||
          is_it_work_description === 1 ||
          is_it_work_description === "1" ||
          String(is_it_work_description).trim().toUpperCase() === "YES"
          ? 1
          : 0;

      // Validation
      if (
        !project_id ||
        !site_id ||
        rep_task === undefined ||
        Number(rep_task) <= 0 ||
        isNaN(Number(rep_task))
      ) {
        return res.status(400).json({
          success: false,
          message: "project_id, site_id & positive rep_task are required"
        });
      }

      if (isWorkDescFlag === 0 && !bom_id) {
        return res.status(400).json({
          success: false,
          message: "bom_id is required when is_it_work_description is 0 (BOM)"
        });
      }

      if (isWorkDescFlag === 1 && !project_work_description_id && !billing_id) {
        return res.status(400).json({
          success: false,
          message: "billing_id or project_work_description_id is required when is_it_work_description is 1 (Work Description)"
        });
      }

      const pId = Number(project_id);
      const sId = Number(site_id);
      const bId = isWorkDescFlag === 0 ? Number(bom_id) : null;
      const billId =
        billing_id !== undefined && billing_id !== null && billing_id !== ""
          ? Number(billing_id)
          : null;
      let pwdId =
        project_work_description_id !== undefined &&
          project_work_description_id !== null &&
          project_work_description_id !== ""
          ? Number(project_work_description_id)
          : null;

      if (isWorkDescFlag === 1 && !pwdId && billId !== null) {
        const billingRow = await selectOneData(
          "md_project_billing",
          "project_work_description_id",
          `billing_id = ${billId}`
        );
        if (billingRow?.project_work_description_id) {
          pwdId = Number(billingRow.project_work_description_id);
        }
      }

      const timestamp = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

      // Resolve label for Work Description if caller omitted bom_name
      let resolvedBomName = String(bom_name || "").trim();
      if (isWorkDescFlag === 1 && !resolvedBomName && pwdId) {
        const wdRow = await selectOneData(
          "md_project_work_description",
          "work_description",
          `project_work_description_id = ${pwdId}`
        );
        resolvedBomName = wdRow?.work_description || "Work Description";
      }

      // Check existing record safely with parameterized query
      let checkSql = `
        SELECT *
        FROM tx_project_details_with_estimation
        WHERE project_id = ?
          AND site_id = ?
          AND is_it_work_description = ?
      `;
      const checkParams = [pId, sId, isWorkDescFlag];

      if (isWorkDescFlag === 0) {
        checkSql += ` AND bom_id = ?`;
        checkParams.push(bId);
      } else if (pwdId !== null) {
        checkSql += ` AND project_work_description_id = ?`;
        checkParams.push(pwdId);
      } else {
        checkSql += ` AND project_work_description_id IS NULL`;
      }

      if (billId !== null) {
        checkSql += ` AND billing_id = ?`;
        checkParams.push(billId);
      } else {
        checkSql += ` AND (billing_id IS NULL OR billing_id = 0)`;
      }

      const existingData = await customSelectSqlQuery2(checkSql, checkParams, false);
      const existing = Array.isArray(existingData)
        ? existingData[0]
        : existingData;

      // =====================================================
      // UPDATE CASE (ACCUMULATE rep_task)
      // =====================================================
      if (existing) {
        const previousRepTask = Number(existing.rep_task) || 0;
        const newRepTask = Number(rep_task) || 0;
        const updatedRepTask = Math.round((previousRepTask + newRepTask) * 100) / 100;

        const setValues = {
          is_it_work_description: isWorkDescFlag,
          bom_name: resolvedBomName || existing.bom_name,
          rep_task: updatedRepTask,
          updated_at: timestamp,
          bom_price: Number(bom_price) || 0,
          bom_unit: bom_unit || null,
          bom_value_unit: bom_value_unit || null,
        };

        if (billId !== null) {
          setValues.billing_id = billId;
        }
        if (pwdId !== null) {
          setValues.project_work_description_id = pwdId;
        }

        const condition = `project_estimation_id = ${Number(existing.project_estimation_id)}`;

        await updateData(
          "tx_project_details_with_estimation",
          setValues,
          condition
        );

        return res.status(200).json({
          success: true,
          message: "Estimation updated successfully (rep_task accumulated)",
          data: {
            previousRepTask,
            addedRepTask: newRepTask,
            finalRepTask: updatedRepTask,
            is_it_work_description: Boolean(isWorkDescFlag)
          }
        });
      }

      // =====================================================
      // INSERT CASE
      // =====================================================
      const insertValues = {
        project_id: pId,
        site_id: sId,
        bom_id: bId,
        is_it_work_description: isWorkDescFlag,
        project_work_description_id: pwdId,
        bom_name: resolvedBomName,
        rep_task: Number(rep_task) || 0,
        bom_price: Number(bom_price) || 0,
        bom_unit: bom_unit || null,
        bom_value_unit: bom_value_unit || null,
        created_by: req.user?.id || null,
        created_at: timestamp,
        updated_at: timestamp
      };

      if (billId !== null) {
        insertValues.billing_id = billId;
      }

      await insertData(
        "tx_project_details_with_estimation",
        insertValues
      );

      return res.status(201).json({
        success: true,
        message: `${isWorkDescFlag ? "Work description" : "BOM"} estimation created successfully`,
        data: {
          finalRepTask: Number(rep_task) || 0,
          is_it_work_description: Boolean(isWorkDescFlag)
        }
      });

    } catch (err) {
      console.error("Error in createOrUpdateProjectEstimation:", err);

      return res.status(500).json({
        success: false,
        message: "Unable to create/update estimation"
      });
    }
  };

  // Add this new method in ProjectEstimationController
  updateEstimationDirect = async (req, res) => {
    try {
      await ensureEstimationSchema();

      const {
        project_estimation_id,
        rep_task,
        bom_price,
        bom_unit,
        bom_value_unit,
        bom_name,
        billing_id,
        is_it_work_description,
        project_work_description_id,
        bom_id
      } = req.body;

      if (!project_estimation_id) {
        return res.status(400).json({ success: false, message: "project_estimation_id is required" });
      }

      const timestamp = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

      const setValues = {
        rep_task: Number(rep_task) || 0,
        bom_price: Number(bom_price) || 0,
        bom_unit: bom_unit || null,
        bom_value_unit: bom_value_unit || null,
        updated_at: timestamp
      };

      const billId =
        billing_id !== undefined && billing_id !== null && billing_id !== ""
          ? Number(billing_id)
          : null;
      if (billId !== null) {
        setValues.billing_id = billId;
      }

      if (is_it_work_description !== undefined) {
        const isWorkDescFlag =
          is_it_work_description === true ||
            is_it_work_description === 1 ||
            is_it_work_description === "1" ||
            String(is_it_work_description).trim().toUpperCase() === "YES"
            ? 1
            : 0;

        setValues.is_it_work_description = isWorkDescFlag;

        if (isWorkDescFlag === 1) {
          let pwdId =
            project_work_description_id !== undefined &&
              project_work_description_id !== null &&
              project_work_description_id !== ""
              ? Number(project_work_description_id)
              : null;

          if (!pwdId && billId !== null) {
            const billingRow = await selectOneData(
              "md_project_billing",
              "project_work_description_id",
              `billing_id = ${billId}`
            );
            if (billingRow?.project_work_description_id) {
              pwdId = Number(billingRow.project_work_description_id);
            }
          }

          if (!pwdId && billId === null) {
            return res.status(400).json({
              success: false,
              message: "billing_id or project_work_description_id is required when is_it_work_description is 1"
            });
          }

          setValues.bom_id = null;
          setValues.project_work_description_id = pwdId;

          if ((!bom_name || String(bom_name).trim() === "") && pwdId) {
            const wdRow = await selectOneData(
              "md_project_work_description",
              "work_description",
              `project_work_description_id = ${pwdId}`
            );
            if (wdRow?.work_description) {
              setValues.bom_name = wdRow.work_description;
            }
          }
        } else {
          if (!bom_id) {
            return res.status(400).json({
              success: false,
              message: "bom_id is required when is_it_work_description is 0 (BOM)"
            });
          }

          setValues.bom_id = Number(bom_id);
          setValues.project_work_description_id = null;

          if (!bom_name || String(bom_name).trim() === "") {
            const bomRow = await selectOneData(
              "md_bom",
              "bom_name",
              `bom_id = ${Number(bom_id)}`
            );
            if (bomRow?.bom_name) {
              setValues.bom_name = bomRow.bom_name;
            }
          }
        }
      }

      if (bom_name !== undefined && bom_name !== null && String(bom_name).trim() !== "") {
        setValues.bom_name = String(bom_name).trim();
      }

      await updateData(
        "tx_project_details_with_estimation",
        setValues,
        `project_estimation_id = ${Number(project_estimation_id)}`
      );

      return res.status(200).json({ success: true, message: "Estimation updated successfully" });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: "Unable to update estimation" });
    }
  };



// ======================================================
// GET ONE by ID
// ======================================================
getProjectEstimation = async (req, res) => {
  try {
    const { id } = req.params;

    const condition = `project_estimation_id = ${Number(id)}`;
    const data = await selectOneData("tx_project_details_with_estimation", "*", condition);

    return res.status(200).json({ success: true, data });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch estimation"
    });
  }
};

// ======================================================
// GET ALL
// ======================================================
getAllProjectEstimations = async (req, res) => {
  try {
    await ensureEstimationSchema();

    const sql = `
        SELECT t.*,
          p.project_name,
          s.project_site_name,
          b.bom_name AS original_bom_name,
          rwd.work_description AS selected_work_description,
          billing.billing_id,
          wd.work_description AS project_work_description,
          t.bom_price,
          t.bom_unit,
          t.bom_value_unit
        FROM tx_project_details_with_estimation t
        LEFT JOIN md_project p ON t.project_id = p.project_id
        LEFT JOIN md_project_site s ON t.site_id = s.project_site_id
        LEFT JOIN md_bom b ON t.bom_id = b.bom_id
        LEFT JOIN md_project_work_description rwd ON t.project_work_description_id = rwd.project_work_description_id
        LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id
        LEFT JOIN md_project_work_description wd ON billing.project_work_description_id = wd.project_work_description_id
        ORDER BY t.project_estimation_id DESC
      `;

    const rows = await customSelectSqlQuery(sql);

    return res.status(200).json({ success: true, data: rows });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch estimation list"
    });
  }
};

// ======================================================
// DELETE
// ======================================================
deleteProjectEstimation = async (req, res) => {
  try {
    const { id } = req.params;

    const condition = `project_estimation_id = ${Number(id)}`;
    const deleted = await deleteData("tx_project_details_with_estimation", condition);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Estimation not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Estimation deleted successfully"
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to delete estimation"
    });
  }
};

//========================================
//  decreaseRepTask
//========================================

decreaseRepTask = async (req, res) => {
  try {
    const { project_id, site_id, bom_id, project_estimation_id } = req.body;

    let existing = null;

    if (project_estimation_id) {
      existing = await customSelectSqlQuery2(
        `SELECT * FROM tx_project_details_with_estimation WHERE project_estimation_id = ?`,
        [Number(project_estimation_id)],
        false
      );
    } else {
      // Validation
      if (!project_id || !site_id || !bom_id) {
        return res.status(400).json({
          success: false,
          message: "project_id, site_id, bom_id are required"
        });
      }

      const existingData = await customSelectSqlQuery2(
        `SELECT * FROM tx_project_details_with_estimation WHERE project_id = ? AND site_id = ? AND bom_id = ?`,
        [Number(project_id), Number(site_id), Number(bom_id)],
        false
      );
      existing = Array.isArray(existingData) ? existingData[0] : existingData;
    }

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Estimation not found"
      });
    }

    const currentRepTask = Number(existing.rep_task) || 0;

    // Prevent negative values
    if (currentRepTask <= 0) {
      return res.status(400).json({
        success: false,
        message: "rep_task is already 0, cannot decrease further"
      });
    }

    const updatedRepTask = currentRepTask > 1 ? Math.round((currentRepTask - 1) * 100) / 100 : 0;
    const timestamp = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

    // Update DB
    const setValues = {
      rep_task: updatedRepTask,
      updated_at: timestamp
    };

    const condition = `project_estimation_id = ${Number(existing.project_estimation_id)}`;

    await updateData(
      "tx_project_details_with_estimation",
      setValues,
      condition
    );

    return res.status(200).json({
      success: true,
      message: "rep_task decreased successfully",
      data: {
        previousRepTask: currentRepTask,
        finalRepTask: updatedRepTask
      }
    });

  } catch (err) {
    console.error("Error in decreaseRepTask:", err);

    return res.status(500).json({
      success: false,
      message: "Unable to decrease rep_task"
    });
  }
};

// ======================================================
// FULL DETAILS WITH AGGREGATION
// ======================================================
getAllBomFullDetails = async (req, res) => {
  try {
    await ensureEstimationSchema();

    const sql = `
        SELECT 
          t.project_estimation_id,
          t.project_id,
          p.project_name,
          t.site_id,
          s.project_site_name,
          t.is_it_work_description,
          t.project_work_description_id,
          
          t.bom_id,
          COALESCE(NULLIF(t.bom_name, ''), rwd.work_description) AS bom_name,
          t.rep_task,
          t.billing_id,
          t.bom_price,
          t.bom_unit,
          t.bom_value_unit,
          

          wd.work_description AS project_work_description,

          bp.bom_progress_id,
          bp.bom_progress_name,
          bp.sl_number,

          bi.bom_item_id,
          bi.product_id,
          bi.qty AS per_unit_qty,
          bi.total_qty,

          pr.product_name,
          pr.product_type_id,
          uom.unit_name AS unit

        FROM tx_project_details_with_estimation t
        LEFT JOIN md_project p ON t.project_id = p.project_id
        LEFT JOIN md_project_site s ON t.site_id = s.project_site_id
        LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id
        LEFT JOIN md_project_work_description wd ON billing.project_work_description_id = wd.project_work_description_id
        LEFT JOIN md_project_work_description rwd ON t.project_work_description_id = rwd.project_work_description_id

        LEFT JOIN md_bom_progress bp ON t.bom_id = bp.bom_id
        LEFT JOIN md_bom_item bi ON bp.bom_progress_id = bi.bom_progress_id 
                                  AND t.bom_id = bi.bom_id
        LEFT JOIN md_product pr ON bi.product_id = pr.product_id
        LEFT JOIN md_unit uom ON pr.unit_id = uom.unit_id

        ORDER BY t.project_estimation_id, bp.sl_number, bi.bom_item_id
      `;

    const rows = await customSelectSqlQuery(sql);

    const map = new Map();

    for (const row of rows) {
      if (!map.has(row.project_estimation_id)) {
        map.set(row.project_estimation_id, {
          project_estimation_id: row.project_estimation_id,
          project_id: row.project_id,
          project_name: row.project_name,
          site_id: row.site_id,
          site_name: row.project_site_name,
          is_it_work_description: Boolean(row.is_it_work_description),
          project_work_description_id: row.project_work_description_id || null,
          bom_id: row.bom_id,
          bom_name: row.bom_name,
          rep_task: row.rep_task,
          bom_price: row.bom_price,
          bom_unit: row.bom_unit,
          bom_value_unit: row.bom_value_unit,
          billing_id: row.billing_id,
          project_work_description: row.project_work_description,
          progresses: new Map()
        });
      }

      const est = map.get(row.project_estimation_id);

      if (row.bom_progress_id && !est.progresses.has(row.bom_progress_id)) {
        est.progresses.set(row.bom_progress_id, {
          bom_progress_id: row.bom_progress_id,
          bom_progress_name: row.bom_progress_name,
          sl_number: row.sl_number,
          items: []
        });
      }

      if (row.bom_item_id && row.bom_progress_id) {
        est.progresses.get(row.bom_progress_id).items.push({
          bom_item_id: row.bom_item_id,
          product_id: row.product_id,
          qty: row.per_unit_qty,
          total_qty: row.total_qty,

          product: {
            product_id: row.product_id,
            product_name: row.product_name,
            unit: row.unit || 'Pc',
            product_type_id: row.product_type_id
          }
        });
      }
    }

    const result = [];
    for (const est of map.values()) {
      est.progresses = Array.from(est.progresses.values());
      result.push(est);
    }

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch full BOM estimation details"
    });
  }
};

// ======================================================
// GET BOM DETAILS BY PROJECT AND SITE
// FIXED: Now properly JOINs with unit table
// ======================================================

//  getBomFullDetailsByProjectAndSite = async (req, res) => {
//   try {
//     const { project_id, project_site_id } = req.body;  

//     if (!project_id || !project_site_id) {
//       return res.status(400).json({
//         success: false,
//         message: "project_id and project_site_id are required"
//       });
//     }

//     const sql = `
//       SELECT 
//         t.project_estimation_id,
//         t.project_id,
//         p.project_name,
//         t.site_id,
//         s.project_site_name,

//         t.bom_id,
//         t.bom_name,
//         t.rep_task,
//         t.billing_id,
//         t.bom_price,
//         t.bom_unit,
//         t.bom_value_unit,

//         billing.project_work_description,
//         billing.unit AS billing_unit,           --  Additional field
//         billing.quantity AS billing_quantity,   --  Additional field
//         billing.rate AS billing_rate,           --  Additional field
//         billing.amount AS billing_amount,       --  Additional field
//         billing.remarks AS billing_remarks,     --  Additional field

//         bp.bom_progress_id,
//         bp.bom_progress_name,
//         bp.sl_number,

//         bi.bom_item_id,
//         bi.product_id,
//         bi.qty AS per_unit_qty,
//         bi.total_qty,

//         pr.product_name,
//         pr.product_type_id,
//         uom.unit_name AS unit

//       FROM tx_project_details_with_estimation t
//       LEFT JOIN md_project p ON t.project_id = p.project_id
//       LEFT JOIN md_project_site s ON t.site_id = s.project_site_id
//       LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id

//       LEFT JOIN md_bom_progress bp ON t.bom_id = bp.bom_id
//       LEFT JOIN md_bom_item bi ON bp.bom_progress_id = bi.bom_progress_id 
//                                 AND t.bom_id = bi.bom_id
//       LEFT JOIN md_product pr ON bi.product_id = pr.product_id
//       LEFT JOIN md_unit uom ON pr.unit_id = uom.unit_id

//       WHERE t.project_id = ${project_id}
//         AND t.site_id = ${project_site_id}

//       ORDER BY t.billing_id, t.bom_id, bp.sl_number, bi.bom_item_id
//     `;

//     const rows = await customSelectSqlQuery(sql);

//     if (!rows || rows.length === 0) {
//       return res.status(200).json({
//         success: true,
//         data: [],
//         message: "No estimations found"
//       });
//     }

//     const map = new Map();

//     for (const row of rows) {
//       if (!map.has(row.project_estimation_id)) {
//         map.set(row.project_estimation_id, {
//           project_estimation_id: row.project_estimation_id,
//           project_id: row.project_id,
//           project_name: row.project_name,
//           site_id: row.site_id,
//           site_name: row.project_site_name,
//           bom_id: row.bom_id,
//           bom_name: row.bom_name,
//           rep_task: row.rep_task,
//           billing_id: row.billing_id,
//           project_work_description: row.project_work_description,
//           // Add additional billing fields if you need them

//           bom_price: row.bom_price,
//           bom_unit: row.bom_unit,
//           bom_value_unit: row.bom_value_unit,

//           billing_unit: row.billing_unit,
//           billing_quantity: row.billing_quantity,
//           billing_rate: row.billing_rate,
//           billing_amount: row.billing_amount,
//           billing_remarks: row.billing_remarks,
//           progresses: new Map()
//         });
//       }

//       const est = map.get(row.project_estimation_id);

//       if (row.bom_progress_id && !est.progresses.has(row.bom_progress_id)) {
//         est.progresses.set(row.bom_progress_id, {
//           bom_progress_id: row.bom_progress_id,
//           bom_progress_name: row.bom_progress_name,
//           sl_number: row.sl_number,
//           items: []
//         });
//       }

//       // if (row.bom_item_id && row.bom_progress_id) {
//       //   est.progresses.get(row.bom_progress_id).items.push({
//       //     bom_item_id: row.bom_item_id,
//       //     product_id: row.product_id,
//       //     qty: row.per_unit_qty,
//       //     total_qty: row.total_qty,
//       //     product: {
//       //       product_id: row.product_id,
//       //       product_name: row.product_name,
//       //       unit: row.unit || 'Pc',
//       //       product_type_id: row.product_type_id
//       //     }


//       //   });
//       // }

// if (row.bom_item_id && row.bom_progress_id) {
//   est.progresses.get(row.bom_progress_id).items.push({
//     bom_item_id: row.bom_item_id,
//     product_id: row.product_id,
//     qty: row.per_unit_qty,
//     total_qty: row.total_qty,

//     //  ADD THIS FIELD ONLY (no logic disturbed)
//     total_Material_required_for_bom_quantity: (
//       parseFloat(row.total_qty || 0) * parseFloat(row.rep_task || 1)
//     ).toFixed(2),

//     product: {
//       product_id: row.product_id,
//       product_name: row.product_name,
//       unit: row.unit || 'Pc',
//       product_type_id: row.product_type_id
//     }
//   });
// }


//     }

//     const result = [];
//     for (const est of map.values()) {
//       est.progresses = Array.from(est.progresses.values());
//       result.push(est);
//     }

//     return res.status(200).json({
//       success: true,
//       data: result
//     });

//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({
//       success: false,
//       message: "Unable to fetch BOM estimation details"
//     });
//   }
// };



getBomFullDetailsByProjectAndSite = async (req, res) => {
  try {
    await ensureEstimationSchema();

    const { project_id, project_site_id } = req.body;

    if (!project_id || !project_site_id) {
      return res.status(400).json({
        success: false,
        message: "project_id and project_site_id are required"
      });
    }

    const sql = `
      SELECT 
        t.project_estimation_id,
        t.project_id,
        p.project_name,
        t.site_id,
        s.project_site_name,
        t.is_it_work_description,
        t.project_work_description_id,
        
        t.bom_id,
        COALESCE(NULLIF(t.bom_name, ''), rwd.work_description) AS bom_name,
        t.rep_task,
        t.billing_id,
        t.bom_price,
        t.bom_unit,
        t.bom_value_unit,

        wd.work_description AS project_work_description,
        billing.unit AS billing_unit,           --  Additional field
        billing.quantity AS billing_quantity,   --  Additional field
        billing.rate AS billing_rate,           --  Additional field
        billing.amount AS billing_amount,       --  Additional field
        billing.remarks AS billing_remarks,     --  Additional field

        bp.bom_progress_id,
        bp.bom_progress_name,
        bp.sl_number,

        bi.bom_item_id,
        bi.product_id,
        bi.qty AS per_unit_qty,
        bi.total_qty,

        pr.product_name,
        pr.product_type_id,
        uom.unit_name AS unit

      FROM tx_project_details_with_estimation t
      LEFT JOIN md_project p ON t.project_id = p.project_id
      LEFT JOIN md_project_site s ON t.site_id = s.project_site_id
      LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id
      LEFT JOIN md_project_work_description wd
        ON billing.project_work_description_id = wd.project_work_description_id
      LEFT JOIN md_project_work_description rwd
        ON t.project_work_description_id = rwd.project_work_description_id

      LEFT JOIN md_bom_progress bp ON t.bom_id = bp.bom_id
      LEFT JOIN md_bom_item bi ON bp.bom_progress_id = bi.bom_progress_id 
                                AND t.bom_id = bi.bom_id
      LEFT JOIN md_product pr ON bi.product_id = pr.product_id
      LEFT JOIN md_unit uom ON pr.unit_id = uom.unit_id

      WHERE t.project_id = ?
        AND t.site_id = ?

      ORDER BY t.billing_id, t.project_estimation_id, t.bom_id, bp.sl_number, bi.bom_item_id
    `;

    const rows = await customSelectSqlQuery2(sql, [Number(project_id), Number(project_site_id)]);

    if (!rows || rows.length === 0) {
      return res.status(200).json({
        success: true,
        data: [],
        message: "No estimations found"
      });
    }

    const map = new Map();

    for (const row of rows) {
      if (!map.has(row.project_estimation_id)) {
        map.set(row.project_estimation_id, {
          project_estimation_id: row.project_estimation_id,
          project_id: row.project_id,
          project_name: row.project_name,
          site_id: row.site_id,
          site_name: row.project_site_name,
          is_it_work_description: Boolean(row.is_it_work_description),
          project_work_description_id: row.project_work_description_id || null,
          bom_id: row.bom_id,
          bom_name: row.bom_name,
          rep_task: row.rep_task,
          billing_id: row.billing_id,
          project_work_description: row.project_work_description,
          // Add additional billing fields if you need them

          bom_price: row.bom_price,
          bom_unit: row.bom_unit,
          bom_value_unit: row.bom_value_unit,

          billing_unit: row.billing_unit,
          billing_quantity: row.billing_quantity,
          billing_rate: row.billing_rate,
          billing_amount: row.billing_amount,
          billing_remarks: row.billing_remarks,
          progresses: new Map()
        });
      }

      const est = map.get(row.project_estimation_id);

      if (row.bom_progress_id && !est.progresses.has(row.bom_progress_id)) {
        est.progresses.set(row.bom_progress_id, {
          bom_progress_id: row.bom_progress_id,
          bom_progress_name: row.bom_progress_name,
          sl_number: row.sl_number,
          items: []
        });
      }

      if (row.bom_item_id && row.bom_progress_id) {
        est.progresses.get(row.bom_progress_id).items.push({
          bom_item_id: row.bom_item_id,
          product_id: row.product_id,
          qty: row.per_unit_qty,
          total_qty: row.total_qty,

          total_Material_required_for_bom_quantity: (
            parseFloat(row.total_qty || 0) * parseFloat(row.rep_task || 1)
          ).toFixed(2),

          product: {
            product_id: row.product_id,
            product_name: row.product_name,
            unit: row.unit || 'Pc',
            product_type_id: row.product_type_id
          }
        });
      }
    }

    const result = [];
    for (const est of map.values()) {
      est.progresses = Array.from(est.progresses.values());
      result.push(est);
    }

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch BOM estimation details"
    });
  }
};



// ======================================================
// GET billing_id BY project_id and bom_id
// ======================================================




// getBillingIdByProjectAndBom = async (req, res) => {
//     try {
//       const { project_id, bom_id } = req.body;

//       if (!project_id || !bom_id) {
//         return res.status(400).json({
//           success: false,
//           message: "project_id and bom_id are required"
//         });
//       }

//       const sql = `
//         SELECT 
//           t.billing_id,
//           t.project_estimation_id,
//           t.project_id,
//           t.site_id,
//           t.bom_id,
//           t.bom_name,
//           t.rep_task,
//           t.bom_price,
//           t.bom_unit,
//           t.bom_value_unit,
//           billing.billing_id,
//           billing.project_work_description,
//           billing.unit,
//           billing.quantity,
//           billing.rate,
//           billing.amount,
//           billing.remarks
//         FROM tx_project_details_with_estimation t
//         LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id
//         WHERE t.project_id = ${project_id}
//           AND t.bom_id = ${bom_id}
//         LIMIT 1
//       `;

//       const result = await customSelectSqlQuery(sql, false);

//       if (!result) {
//         return res.status(404).json({
//           success: false,
//           message: "No estimation found for this project and BOM combination"
//         });
//       }

//       return res.status(200).json({
//         success: true,
//         data: result
//       });

//     } catch (err) {
//       console.error(err);
//       return res.status(500).json({
//         success: false,
//         message: "Unable to fetch billing ID"
//       });
//     }
//   };


getBillingIdByProjectAndBom = async (req, res) => {
  try {
    const { project_id, bom_id } = req.body;

    if (!project_id || !bom_id) {
      return res.status(400).json({
        success: false,
        message: "project_id and bom_id are required"
      });
    }

    const sql = `
        SELECT 
          t.billing_id,
          t.project_estimation_id,
          t.project_id,
          t.site_id,
          t.bom_id,
          t.bom_name,
          t.rep_task,
          t.bom_price,
          t.bom_unit,
          t.bom_value_unit,
          billing.billing_id,
          wd.work_description AS project_work_description,
          billing.unit,
          billing.quantity,
          billing.rate,
          billing.amount,
          billing.remarks
        FROM tx_project_details_with_estimation t
        LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id
        LEFT JOIN md_project_work_description wd
          ON billing.project_work_description_id = wd.project_work_description_id
        WHERE t.project_id = ${project_id}
          AND t.bom_id = ${bom_id}
        LIMIT 1
      `;

    const result = await customSelectSqlQuery(sql, false);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "No estimation found for this project and BOM combination"
      });
    }

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch billing ID"
    });
  }
};



//===================================
//===================================

getBomFullDetailsOfAllBomByProject = async (req, res) => {
  try {
    await ensureEstimationSchema();

    const { project_id } = req.params;

    if (!project_id) {
      return res.status(400).json({
        success: false,
        message: "project_id is required"
      });
    }

    const sql = `
      SELECT 
        t.project_estimation_id,
        t.project_id,
        p.project_name,
        t.site_id,
        s.project_site_name,
        t.is_it_work_description,
        t.project_work_description_id,
        t.bom_id,
        COALESCE(NULLIF(t.bom_name, ''), rwd.work_description) AS bom_name,
        t.rep_task,
        t.billing_id,
        t.bom_price,
        t.bom_unit,
        t.bom_value_unit,

        wd.work_description AS project_work_description,
        billing.unit AS billing_unit,
        billing.quantity AS billing_quantity,
        billing.rate AS billing_rate,
        billing.amount AS billing_amount,
        billing.remarks AS billing_remarks,

        bp.bom_progress_id,
        bp.bom_progress_name,
        bp.sl_number,

        bi.bom_item_id,
        bi.product_id,
        bi.qty AS per_unit_qty,
        bi.total_qty,

        pr.product_name,
        pr.product_type_id,
        uom.unit_name AS unit

      FROM tx_project_details_with_estimation t
      INNER JOIN md_project p ON t.project_id = p.project_id
      LEFT JOIN md_project_site s ON t.site_id = s.project_site_id
      LEFT JOIN md_project_billing billing ON t.billing_id = billing.billing_id
      LEFT JOIN md_project_work_description wd
        ON billing.project_work_description_id = wd.project_work_description_id
      LEFT JOIN md_project_work_description rwd
        ON t.project_work_description_id = rwd.project_work_description_id
      LEFT JOIN md_bom_progress bp ON t.bom_id = bp.bom_id
      LEFT JOIN md_bom_item bi 
        ON bp.bom_progress_id = bi.bom_progress_id 
        AND t.bom_id = bi.bom_id
      LEFT JOIN md_product pr ON bi.product_id = pr.product_id
      LEFT JOIN md_unit uom ON pr.unit_id = uom.unit_id
      WHERE t.project_id = ?
      ORDER BY t.billing_id, t.project_estimation_id, t.bom_id, bp.sl_number, bi.bom_item_id
    `;

    const rows = await customSelectSqlQuery2(sql, [project_id]);

    if (!rows.length) {
      return res.status(200).json({
        success: true,
        data: []
      });
    }

    const map = new Map();

    for (const row of rows) {

      let est = map.get(row.project_estimation_id);

      if (!est) {
        est = {
          project_estimation_id: row.project_estimation_id,
          project_id: row.project_id,
          project_name: row.project_name,
          site_id: row.site_id,
          site_name: row.project_site_name,
          is_it_work_description: Boolean(row.is_it_work_description),
          project_work_description_id: row.project_work_description_id || null,
          bom_id: row.bom_id,
          bom_name: row.bom_name,
          rep_task: row.rep_task,
          bom_price: row.bom_price,
          bom_unit: row.bom_unit,
          bom_value_unit: row.bom_value_unit,
          billing_id: row.billing_id,
          project_work_description: row.project_work_description,
          billing_unit: row.billing_unit,
          billing_quantity: row.billing_quantity,
          billing_rate: row.billing_rate,
          billing_amount: row.billing_amount,
          billing_remarks: row.billing_remarks,
          progresses: new Map()
        };

        map.set(row.project_estimation_id, est);
      }

      if (row.bom_progress_id) {
        let progress = est.progresses.get(row.bom_progress_id);

        if (!progress) {
          progress = {
            bom_progress_id: row.bom_progress_id,
            bom_progress_name: row.bom_progress_name,
            sl_number: row.sl_number,
            items: []
          };

          est.progresses.set(row.bom_progress_id, progress);
        }

        if (row.bom_item_id) {
          progress.items.push({
            bom_item_id: row.bom_item_id,
            product_id: row.product_id,
            qty: row.per_unit_qty,
            total_qty: row.total_qty,
            product: {
              product_id: row.product_id,
              product_name: row.product_name,
              unit: row.unit || "Pc",
              product_type_id: row.product_type_id
            }
          });
        }
      }
    }

    const result = Array.from(map.values()).map(est => ({
      ...est,
      progresses: Array.from(est.progresses.values())
    }));

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch BOM estimation details"
    });
  }
};





      }

module.exports = new ProjectEstimationController();
