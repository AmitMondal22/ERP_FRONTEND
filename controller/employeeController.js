// const dayjs = require("dayjs");
// const utc = require("dayjs/plugin/utc");
// dayjs.extend(utc);
// const bcrypt = require("bcrypt");
// const crypto = require("crypto");

// const {
//   insertData,
//   selectData,
//   selectOneData,
//   updateData,
//   deleteData,
// } = require("../models/MasterModel");

// const { sendEmployeeCredentials } = require("../utils/mailer");


// const generateEmployeePassword = (firstName, employeeDob) => {
//   if (!firstName || !employeeDob) {
//     throw new Error("First name and employee DOB are required");
//   }

//   // Capitalize first name
//   const formattedName =
//     firstName.charAt(0).toUpperCase() +
//     firstName.slice(1).toLowerCase();

//   let year;

//   // DD/MM/YYYY
//   if (employeeDob.includes("/")) {
//     year = employeeDob.split("/")[2];
//   }
//   // YYYY-MM-DD
//   else if (employeeDob.includes("-")) {
//     year = employeeDob.split("-")[0];
//   } 
//   // Fallback
//   else {
//     const date = new Date(employeeDob);
//     if (isNaN(date)) {
//       throw new Error("Invalid employee_dob format");
//     }
//     year = date.getFullYear();
//   }

//   if (!year || year.length !== 4) {
//     throw new Error("Invalid year extracted from employee_dob");
//   }

//   return `${formattedName}@${year}`;
// };


// class EmployeeController {


//   // generateRandomPassword = (length = 8) => {
//   //   return crypto.randomInt(Math.pow(10, length - 1), Math.pow(10, length)).toString();
//   // };


//   // // Add 
//   // addEmployee = async (req, res) => {
//   //   try {
//   //     const {
//   //       first_name,
//   //       middle_name,
//   //       last_name,
//   //       email,
//   //       phone,
//   //       hire_date,
//   //       department,
//   //       job_title,
//   //       manager_id,
//   //       base_salary,
//   //       allowance,
//   //       status,
//   //       em_id,
//   //       employee_dob,
//   //       employee_address,
//   //       city_id,
//   //       employee_designation_id,
//   //       department_id,
//   //       date_of_joining,
//   //       role,
//   //     } = req.body;

//   //     if (!first_name || !last_name || !email || !phone) {
//   //       return res.status(400).json({
//   //         success: false,
//   //         message: "Required fields missing: first_name, last_name, email, phone",
//   //       });
//   //     }

//   //     const created_at = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");
    
//   //     // Full name
//   //     const full_name = [first_name, middle_name, last_name].filter(Boolean).join(" ");

//   //     // Generate and hash password
//   //     const plainPassword = this.generateRandomPassword(8);
//   //     const hashedPassword = await bcrypt.hash(plainPassword, 10);

//   //     // Insert into users table
//   //     const userData = {
//   //       name: full_name,
//   //       email,
//   //       mobile_no: phone,
//   //       password: hashedPassword,
//   //       otp_status: false,
//   //       user_status: role == "wk" ? false : true, // activate by default?
//   //       role,
//   //       create_by: req.user?.id || null,
//   //       created_at,
//   //     };

//   //     const user_id = await insertData("users", userData);
//   //     if (!user_id) throw new Error("Failed to create user record");

//   //     // Insert into employees table
//   //     const employeeData = {
//   //       user_id,
//   //       first_name,
//   //       middle_name,
//   //       last_name,
//   //       email,
//   //       phone,
//   //       hire_date,
//   //       department,
//   //       job_title,
//   //       manager_id,
//   //       base_salary,
//   //       allowance,
//   //       em_id,
//   //       employee_dob,
//   //       employee_address,
//   //       city_id,
//   //       employee_designation_id,
//   //       department_id,
//   //       date_of_joining,
//   //       status,
//   //       created_at,
//   //     };

//   //     const employee_id = await insertData("em_employees", employeeData);
//   //     if (!employee_id) throw new Error("Failed to create employee record");

//   //     res.status(201).json({
//   //       success: true,
//   //       message: "Employee created successfully",
//   //       data: {
//   //         employee_id,
//   //         user_id,
//   //         full_name,
//   //         email,
//   //         phone,
//   //         department,
//   //         job_title,
//   //         created_at,
//   //       }
//   //     });
//   //   } catch (error) {
//   //     console.error("Error in addEmployee:", error.message);
//   //     res.status(500).json({
//   //       success: false,
//   //       message: "Unable to add employee",
//   //       error: error.message,
//   //     });
//   //   }
//   // };

 

// addEmployee = async (req, res) => {
//   try {
//     const {
//       first_name,
//       middle_name,
//       last_name,
//       email,
//       phone,
//       employee_dob,
//       hire_date,
//       department,
//       job_title,
//       manager_id,
//       base_salary,
//       allowance,
//       em_id,
//       employee_address,
//       city_id,
//       employee_designation_id,
//       department_id,
//       date_of_joining,
//       status,
//       role,
//     } = req.body;

//     // Required fields
//     if (!first_name || !last_name || !employee_dob) {
//       return res.status(400).json({
//         success: false,
//         message:
//           "Required fields missing: first_name, last_name, employee_dob",
//       });
//     }

//     const created_at = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

//     // Full name
//     const full_name = [first_name, middle_name, last_name]
//       .filter(Boolean)
//       .join(" ");

//     // Generate password using DOB year
//     const plainPassword = generateEmployeePassword(
//       first_name,
//       employee_dob
//     );
//     const hashedPassword = await bcrypt.hash(plainPassword, 10);

//     // Insert into users table
//     const userData = {
//       name: full_name,
//       email: email || null,
//       mobile_no: phone || null,
//       password: hashedPassword,
//       otp: null,
//       otp_status: false,
//       user_status: role === "WK" ? false : true,
//       role,
//       create_by: req.user?.id || null,
//       created_at,
//     };

//     const user_id = await insertData("users", userData);
//     if (!user_id) throw new Error("Failed to create user");

//     // Insert into em_employees table
//     // const employeeData = {
//     //   user_id,
//     //   first_name,
//     //   middle_name,
//     //   last_name,
//     //   email,
//     //   phone,
//     //   employee_dob,
//     //   hire_date,
//     //   department,
//     //   job_title,
//     //   manager_id,
//     //   base_salary,
//     //   allowance,
//     //   em_id,
//     //   employee_address,
//     //   city_id,
//     //   employee_designation_id,
//     //   department_id,
//     //   date_of_joining,
//     //   status,
//     //   created_at,
//     // };

//     const employeeData = {
//   user_id,
//   first_name,
//   middle_name: middle_name || null,
//   last_name,
//   email: email || null,
//   phone: phone || null,
//   employee_dob,
//   hire_date: hire_date || null,
//   department: department || null,
//   job_title: job_title || null,
//   manager_id: manager_id || null,
//   base_salary: base_salary || null,
//   allowance: allowance || null,
//   em_id: em_id || null,
//   employee_address: employee_address || null,
//   city_id: city_id || null,
//   employee_designation_id: employee_designation_id || null,
//   department_id: department_id || null,
//   date_of_joining: date_of_joining || null,
//   status: status || "active",
//   created_at
// };


//     const employee_id = await insertData("em_employees", employeeData);
//     if (!employee_id) throw new Error("Failed to create employee");

//     // Send credentials via email (if email exists)
//     if (email) {
//       await sendEmployeeCredentials({
//         to: email,
//         employeeId: employee_id,
//         password: plainPassword,
//       });
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Employee created successfully",
//       data: {
//         employee_id,
//         user_id,
//         full_name,
//         email,
//         role,
//       },
//     });
//   } catch (error) {
//     console.error("Error in addEmployee:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Unable to add employee",
//       error: error.message,
//     });
//   }
// };








//   // Get all 
// //   getAllemployee = async (req, res) => {
// //     try {
// //         // const table = "em_employees as a JOIN lo_cities AS b ON a.city_id = b.id JOIN lo_states AS c ON b.state_id = c.id LEFT JOIN em_employees m ON a.manager_id = m.employee_id";
// //         // // Give unique aliases for duplicate column names
// //         // const select = "a.*, b.name AS city_name, b.state_id, c.name AS state_name, m.employee_id AS manager_id,  m.first_name AS manager_first_name, m.last_name AS manager_last_name, m.email AS manager_email";

// //         // const employee = await selectData(table, select, null ,"a.em_id ASC");

// //         const table = `
// //   em_employees AS a
// //   JOIN lo_cities AS b ON a.city_id = b.id
// //   JOIN lo_states AS c ON b.state_id = c.id
// //   LEFT JOIN em_employees AS m ON a.manager_id = m.employee_id
// // `;

// // const select = `
// //   a.*,
// //   b.name AS city_name,
// //   b.state_id,
// //   c.name AS state_name,
// //   m.employee_id AS manager_employee_id,
// //   m.first_name AS manager_first_name,
// //   m.last_name AS manager_last_name,
// //   m.email AS manager_email
// // `;

// // const employee = await selectData(table, select, null, "a.em_id ASC");

        
// //         res.status(200).json({ success: true, data: employee });
// //     } catch (error) {
// //         console.error(error);
// //         res.status(500).json({ success: false, message: "Unable to fetch employee" });
// //     }
// //   };




// getAllemployee = async (req, res) => {
//   try {
//     const table = `
//       em_employees AS a
//       JOIN lo_cities AS b ON a.city_id = b.id
//       JOIN lo_states AS c ON b.state_id = c.id
//       LEFT JOIN users AS u ON a.manager_id = u.id
//     `;

//     const select = `
//       a.*,
//       b.name AS city_name,
//       b.state_id,
//       c.name AS state_name,
//       u.id AS manager_id,
//       u.name AS manager_name,
//       u.email AS manager_email,
//       u.mobile_no AS manager_mobile_no
//     `;

//     const employee = await selectData(
//       table,
//       select,
//       null,
//       "a.em_id ASC"
//     );

//     res.status(200).json({
//       success: true,
//       data: employee
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Unable to fetch employee"
//     });
//   }
// };

//   // Get vendor by ID
//   // getEmployeeById = async (req, res) => {
//   //   try {
//   //     const { employee_id} = req.params;
//   //     const table = "em_employees as a JOIN lo_cities AS b ON a.city_id = b.id JOIN lo_states AS c ON b.state_id = c.id LEFT JOIN em_employees m ON a.manager_id = m.employee_id";
//   //     const condition = `a.employee_id = ${employee_id}`;
//   //     // Give unique aliases for duplicate column names
//   //     const select = "a.*, b.name AS city_name, b.state_id, c.name AS state_name, m.employee_id AS manager_id,  m.first_name AS manager_first_name, m.last_name AS manager_last_name, m.email AS manager_email";
//   //     const employee = await selectOneData(table, select, condition);
//   //      if (!employee) {
//   //       return res.status(404).json({ success: false, message: "employee not found" });
//   //     }
//   //     res.status(200).json({ success: true, data: employee });
//   //   } catch (error) {
//   //     console.error(error);
//   //     res.status(500).json({ success: false, message: "Unable to fetch employee" });
//   //   }
//   // };

// //   getEmployeeById = async (req, res) => {
// //   try {
// //     const { employee_id } = req.params;

// //     const table = `
// //       em_employees AS a
// //       JOIN lo_cities AS b ON a.city_id = b.id
// //       JOIN lo_states AS c ON b.state_id = c.id
// //       LEFT JOIN em_employees m ON a.manager_id = m.employee_id
// //       LEFT JOIN users u ON a.user_id = u.id
// //     `;

// //     const condition = `a.employee_id = ${employee_id}`;

   


// //     const select = `
// //   a.*,
// //   b.name AS city_name,
// //   b.state_id,
// //   c.name AS state_name,

// //   -- manager info
// //   m.employee_id AS manager_employee_id,
// //   m.first_name AS manager_first_name,
// //   m.last_name AS manager_last_name,
// //   m.email AS manager_email,

// //   -- user role
// //   u.role AS employee_role
// // `;


// //     const employee = await selectOneData(table, select, condition);

// //     if (!employee) {
// //       return res.status(404).json({
// //         success: false,
// //         message: "Employee not found",
// //       });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       data: employee,
// //     });

// //   } catch (error) {
// //     console.error("getEmployeeById error:", error);
// //     res.status(500).json({
// //       success: false,
// //       message: "Unable to fetch employee",
// //     });
// //   }
// // };


// getEmployeeById = async (req, res) => {
//   try {
//     const { employee_id } = req.params;

//     const table = `
//       em_employees AS a
//       JOIN lo_cities AS b ON a.city_id = b.id
//       JOIN lo_states AS c ON b.state_id = c.id
//       LEFT JOIN users u ON a.user_id = u.id
//       LEFT JOIN users mu ON a.manager_id = mu.id
//     `;

//     const condition = `a.employee_id = ${employee_id}`;

//     const select = `
//       a.*,
//       a.hire_date,
//       a.date_of_joining,
//       b.name AS city_name,
//       b.state_id,
//       c.name AS state_name,
//       u.role AS employee_role,
//       mu.id AS manager_user_id,
//       mu.name AS manager_name,
//       mu.email AS manager_email,
//       mu.mobile_no AS manager_phone,
//       mu.role AS manager_role
//     `;

//     const employee = await selectOneData(table, select, condition);

//     if (!employee) {
//       return res.status(404).json({
//         success: false,
//         message: "Employee not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: employee,
//     });

//   } catch (error) {
//     console.error("getEmployeeById error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Unable to fetch employee",
//     });
//   }
// };


//   // Update 
//   updateEmployee = async (req, res) => {
//     try {
//       const { id } = req.params; // employee ID
//       const {
//         first_name,
//         middle_name,
//         last_name,
//         email,
//         phone,
//         hire_date,
//         department,
//         job_title,
//         manager_id,
//         base_salary,
//         allowance,
//         status,
//         em_id,
//         employee_dob,
//         employee_address,
//         city_id,
//         employee_designation_id,
//         department_id,
//         date_of_joining,
//         role,
//       } = req.body;

//       const updated_at = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

//       // Build full name if any name part is provided
//       const full_name = [first_name, middle_name, last_name].filter(Boolean).join(" ");

//       // Update users table if email, phone, or role is provided
//       const updateUserValues = {};
//       if (full_name) updateUserValues.name = full_name;
//       if (email) updateUserValues.email = email;
//       if (phone) updateUserValues.mobile_no = phone;
//       if (role) updateUserValues.role = role;
//       updateUserValues.updated_at = updated_at;

//       if (Object.keys(updateUserValues).length > 1) {
//         await updateData("users", updateUserValues, `id = (SELECT user_id FROM em_employees WHERE employee_id = ${id})`);
//       }

//       // Update employees table
//       const updateEmployeeValues = {
//         updated_at,
//       };

//       if (first_name) updateEmployeeValues.first_name = first_name;
//       if (middle_name) updateEmployeeValues.middle_name = middle_name;
//       if (last_name) updateEmployeeValues.last_name = last_name;
//       if (email) updateEmployeeValues.email = email;
//       if (phone) updateEmployeeValues.phone = phone;
//       if (hire_date) updateEmployeeValues.hire_date = hire_date;
//       if (department) updateEmployeeValues.department = department;
//       if (job_title) updateEmployeeValues.job_title = job_title;
//       if (manager_id) updateEmployeeValues.manager_id = manager_id;
//       if (base_salary) updateEmployeeValues.base_salary = base_salary;
//       if (allowance) updateEmployeeValues.allowance = allowance;
//       if (status !== undefined) updateEmployeeValues.status = status;
//       if (em_id) updateEmployeeValues.em_id = em_id;
//       if (employee_dob) updateEmployeeValues.employee_dob = employee_dob;
//       if (employee_address) updateEmployeeValues.employee_address = employee_address;
//       if (city_id) updateEmployeeValues.city_id = city_id;
//       if (employee_designation_id) updateEmployeeValues.employee_designation_id = employee_designation_id;
//       if (department_id) updateEmployeeValues.department_id = department_id;
//       if (date_of_joining) updateEmployeeValues.date_of_joining = date_of_joining;

//       const affectedRows = await updateData("em_employees", updateEmployeeValues, `employee_id = ${id}`);
//       if (affectedRows === 0) {
//         return res.status(404).json({ success: false, message: "Employee not found or no changes made" });
//       }

//       res.status(200).json({ success: true, message: "Employee updated successfully", data: affectedRows });

//     } catch (error) {
//       console.error("Error in updateEmployee:", error.message);
//       res.status(500).json({
//         success: false,
//         message: "Unable to update employee",
//         error: error.message,
//       });
//     }
//   };


//   deleteEmployee = async (req, res) => {
//     try {
//       const { id } = req.params; // employee_id

//       // Fetch the employee record to get the associated user_id
//       const employee = await selectOneData("em_employees",'*', `employee_id = ${id}`);
//       if (!employee) {
//         return res.status(404).json({ success: false, message: "Employee not found" });
//       }
//       const user_id = employee.user_id;

//       // Delete employee record
//       const deletedEmployeeRows = await deleteData("em_employees", `employee_id = ${id}`);
//       if (deletedEmployeeRows === 0) {
//         return res.status(404).json({ success: false, message: "Employee not found or already deleted" });
//       }

//       // Delete associated user record
//       const deletedUserRows = await deleteData("users", `id = ${user_id}`);
//       if (deletedUserRows === 0) {
//         console.warn(`User with ID ${user_id} not found while deleting employee`);
//       }

//       res.status(200).json({ success: true, message: "Employee and user deleted successfully" });
//     } catch (error) {
//       console.error("Error in deleteEmployee:", error.message);
//       res.status(500).json({ success: false, message: "Unable to delete employee and user", error: error.message });
//     }
//   };



// }

// module.exports = new EmployeeController();

/////////////////////////////////////////////////////////////////////////




const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
dayjs.extend(utc);
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const connect = require("../DBConfig/db");
const {
  insertData,
  selectData,
  selectOneData,
  updateData,
  deleteData,
} = require("../models/MasterModel");


const { sendEmployeeCredentials } = require("../utils/mailer");


const generateEmployeePassword = (firstName, employeeDob) => {
  if (!firstName || !employeeDob) {
    throw new Error("First name and employee DOB are required");
  }

  // Capitalize first name
  const formattedName =
    firstName.charAt(0).toUpperCase() +
    firstName.slice(1).toLowerCase();

  let year;

  // DD/MM/YYYY
  if (employeeDob.includes("/")) {
    year = employeeDob.split("/")[2];
  }
  // YYYY-MM-DD
  else if (employeeDob.includes("-")) {
    year = employeeDob.split("-")[0];
  } 
  // Fallback
  else {
    const date = new Date(employeeDob);
    if (isNaN(date)) {
      throw new Error("Invalid employee_dob format");
    }
    year = date.getFullYear();
  }

  if (!year || year.length !== 4) {
    throw new Error("Invalid year extracted from employee_dob");
  }

  return `${formattedName}@${year}`;
};


class EmployeeController {

  addEmployee = async (req, res) => {
    let conn;
    let inTransaction = false;

    try {
      const {
        first_name,
        middle_name,
        last_name,
        email,
        phone,
        employee_dob,
        hire_date,
        department,
        job_title,
        manager_id,
        base_salary,
        allowance,
        em_id,
        employee_address,
        bank_name,
        bank_account_no,
        ifsc_no,
        pf_account_no,
        city_id,
        employee_designation_id,
        department_id,
        date_of_joining,
        status,
        role,
      } = req.body;

      const cleanEmail = email && String(email).trim() !== "" ? String(email).trim() : null;
      const cleanPhone = phone && String(phone).trim() !== "" ? String(phone).trim() : null;
      const cleanEmId = em_id && String(em_id).trim() !== "" ? String(em_id).trim() : null;

      // Required fields
      if (!first_name || !last_name || !employee_dob || !cleanPhone) {
        return res.status(400).json({
          success: false,
          message:
            "Required fields missing: first_name, last_name, employee_dob, phone",
        });
      }

      conn = await connect();

      // Pre-check duplicates cleanly in a single query
      const dupConditions = ["u.mobile_no = ?"];
      const dupParams = [cleanPhone];
      if (cleanEmail) {
        dupConditions.push("u.email = ?");
        dupParams.push(cleanEmail);
      }

      const [existingUsers] = await conn.execute(
        `
          SELECT u.id, u.email, u.mobile_no, e.employee_id
          FROM users u
          LEFT JOIN em_employees e ON u.id = e.user_id
          WHERE ${dupConditions.join(" OR ")}
          LIMIT 1
        `,
        dupParams
      );

      if (existingUsers.length > 0) {
        const dup = existingUsers[0];
        const phoneMatched = String(dup.mobile_no || "") === cleanPhone;
        const emailMatched = cleanEmail && String(dup.email || "").toLowerCase() === cleanEmail.toLowerCase();
        const conflictField =
          phoneMatched && emailMatched
            ? "Phone number and email"
            : phoneMatched
              ? "Phone number"
              : "Email";

        return res.status(400).json({
          success: false,
          message: dup.employee_id
            ? `${conflictField} already exists for an employee`
            : `${conflictField} already exists in users (orphan user id ${dup.id} with no employee profile)`,
        });
      }

      const created_at = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

      // Full name
      const full_name = [first_name, middle_name, last_name]
        .filter(Boolean)
        .join(" ");

      // Generate password using DOB year
      const plainPassword = generateEmployeePassword(
        first_name,
        employee_dob
      );
      const hashedPassword = await bcrypt.hash(plainPassword, 10);

      await conn.beginTransaction();
      inTransaction = true;

      // Insert into users table
      const [userResult] = await conn.execute(
        `
          INSERT INTO users (
            name, email, mobile_no, password, otp, otp_status,
            user_status, role, create_by, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          full_name,
          cleanEmail,
          cleanPhone,
          hashedPassword,
          null,
          0,
          role === "WK" ? 0 : 1,
          role || "EM",
          req.user?.id || null,
          created_at,
        ]
      );

      const user_id = userResult?.insertId;
      if (!user_id) throw new Error("Failed to create user");

      // Insert into em_employees table
      const [empResult] = await conn.execute(
        `
          INSERT INTO em_employees (
            user_id, first_name, middle_name, last_name, email, phone,
            employee_dob, hire_date, department, job_title, manager_id,
            base_salary, allowance, em_id, employee_address, bank_name,
            bank_account_no, ifsc_no, pf_account_no, city_id,
            employee_designation_id, department_id, date_of_joining,
            status, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          user_id,
          first_name,
          middle_name || null,
          last_name,
          cleanEmail,
          cleanPhone,
          employee_dob,
          hire_date || null,
          department || null,
          job_title || null,
          manager_id || null,
          base_salary || null,
          allowance || null,
          cleanEmId,
          employee_address || null,
          bank_name || null,
          bank_account_no || null,
          ifsc_no || null,
          pf_account_no || null,
          city_id || null,
          employee_designation_id || null,
          department_id || null,
          date_of_joining || null,
          status || "active",
          created_at,
        ]
      );

      const employee_id = empResult?.insertId;
      if (!employee_id) throw new Error("Failed to create employee");

      await conn.commit();
      inTransaction = false;

      // Release DB connection promptly before sending email
      await conn.end();
      conn = null;

      console.log("========== EMAIL DEBUG START ==========");
      console.log("Employee Email :", cleanEmail);
      console.log("Employee ID :", employee_id);

      // Send credentials via email outside transaction so email failure never leaves partial DB state
      let emailSent = true;
      if (cleanEmail) {
        try {
          await sendEmployeeCredentials({
            to: cleanEmail,
            employeeId: employee_id,
            password: plainPassword,
          });
        } catch (mailErr) {
          emailSent = false;
          console.error("Failed to send employee credentials email:", mailErr.message);
        }
      }

      return res.status(201).json({
        success: true,
        message: emailSent
          ? "Employee created successfully"
          : "Employee created successfully, but credentials email could not be sent",
        data: {
          employee_id,
          user_id,
          full_name,
          email: cleanEmail,
          role: role || "EM",
        },
      });
    } catch (error) {
      if (conn && inTransaction) {
        try {
          await conn.rollback();
        } catch (rollbackErr) {
          console.error("Rollback failed in addEmployee:", rollbackErr.message);
        }
      }

      if (error?.code === "ER_DUP_ENTRY" || error?.errno === 1062) {
        const msg = String(error.sqlMessage || error.message || "");
        const field = msg.includes("email") ? "Email" : "Phone number";
        return res.status(400).json({
          success: false,
          message: `${field} already exists`,
          error: error.message,
        });
      }

      console.error("Error in addEmployee:", error);
      return res.status(500).json({
        success: false,
        message: "Unable to add employee",
        error: error.message,
      });
    } finally {
      if (conn) {
        try {
          await conn.end();
        } catch (_) {
          // ignore close/release error
        }
      }
    }
  };


  getAllemployee = async (req, res) => {
    try {
      // const table = `
      //   em_employees AS a
      //   JOIN lo_cities AS b ON a.city_id = b.id
      //   JOIN lo_states AS c ON b.state_id = c.id
      //   LEFT JOIN users AS u ON a.manager_id = u.id
      // `;

      const table = `
  em_employees AS a
  LEFT JOIN lo_cities AS b ON a.city_id = b.id
  LEFT JOIN lo_states AS c ON b.state_id = c.id
  LEFT JOIN users AS u ON a.manager_id = u.id
`;

      const select = `
        a.*,
        b.name AS city_name,
        b.state_id,
        c.name AS state_name,
        u.id AS manager_id,
        u.name AS manager_name,
        u.email AS manager_email,
        u.mobile_no AS manager_mobile_no
      `;

      const employee = await selectData(
        table,
        select,
        null,
        "a.em_id ASC"
      );

      res.status(200).json({
        success: true,
        data: employee
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Unable to fetch employee"
      });
    }
  };


  // getEmployeeById = async (req, res) => {
  //   try {
  //     const { employee_id } = req.params;

  //     const table = `
  //       em_employees AS a
  //       JOIN lo_cities AS b ON a.city_id = b.id
  //       JOIN lo_states AS c ON b.state_id = c.id
  //       LEFT JOIN users u ON a.user_id = u.id
  //       LEFT JOIN users mu ON a.manager_id = mu.id
  //     `;

  //     const condition = `a.employee_id = ${employee_id}`;

  //     const select = `
  //       a.*,
  //       a.hire_date,
  //       a.date_of_joining,
  //       b.name AS city_name,
  //       b.state_id,
  //       c.name AS state_name,
  //       u.role AS employee_role,
  //       mu.id AS manager_user_id,
  //       mu.name AS manager_name,
  //       mu.email AS manager_email,
  //       mu.mobile_no AS manager_phone,
  //       mu.role AS manager_role
  //     `;

  //     const employee = await selectOneData(table, select, condition);

  //     if (!employee) {
  //       return res.status(404).json({
  //         success: false,
  //         message: "Employee not found",
  //       });
  //     }

  //     res.status(200).json({
  //       success: true,
  //       data: employee,
  //     });

  //   } catch (error) {
  //     console.error("getEmployeeById error:", error);
  //     res.status(500).json({
  //       success: false,
  //       message: "Unable to fetch employee",
  //     });
  //   }
  // };


  getEmployeeById = async (req, res) => {
  try {
    const { employee_id } = req.params;

    const table = `
      em_employees AS a
      LEFT JOIN lo_cities AS b ON a.city_id = b.id
      LEFT JOIN lo_states AS c ON b.state_id = c.id
      LEFT JOIN users u ON a.user_id = u.id
      LEFT JOIN users mu ON a.manager_id = mu.id
    `;

    const condition = `a.employee_id = ${employee_id}`;

    const select = `
      a.*,
      a.hire_date,
      a.date_of_joining,
      b.name AS city_name,
      b.state_id,
      c.name AS state_name,
      u.role AS employee_role,
      mu.id AS manager_user_id,
      mu.name AS manager_name,
      mu.email AS manager_email,
      mu.mobile_no AS manager_phone,
      mu.role AS manager_role
    `;

    const employee = await selectOneData(table, select, condition);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });

  } catch (error) {
    console.error("getEmployeeById error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch employee",
    });
  }
};
  updateEmployee = async (req, res) => {
    try {
      const { id } = req.params; // employee ID
      const {
        first_name,
        middle_name,
        last_name,
        email,
        phone,
        hire_date,
        department,
        job_title,
        manager_id,
        base_salary,
        allowance,
        status,
        em_id,
        employee_dob,
        employee_address,
        bank_name,
        bank_account_no,
        ifsc_no,
        pf_account_no,
        city_id,
        employee_designation_id,
        department_id,
        date_of_joining,
        role,
      } = req.body;

      const updated_at = dayjs().utc().format("YYYY-MM-DD HH:mm:ss");

      // Build full name if any name part is provided
      const full_name = [first_name, middle_name, last_name].filter(Boolean).join(" ");

      // Update users table if email, phone, or role is provided
      const updateUserValues = {};
      if (full_name) updateUserValues.name = full_name;
      if (email) updateUserValues.email = email;
      if (phone) updateUserValues.mobile_no = phone;
      if (role) updateUserValues.role = role;
      updateUserValues.updated_at = updated_at;

      if (Object.keys(updateUserValues).length > 1) {
        await updateData("users", updateUserValues, `id = (SELECT user_id FROM em_employees WHERE employee_id = ${id})`);
      }

      // Update employees table
      const updateEmployeeValues = {
        updated_at,
      };

      if (first_name) updateEmployeeValues.first_name = first_name;
      if (middle_name) updateEmployeeValues.middle_name = middle_name;
      if (last_name) updateEmployeeValues.last_name = last_name;
      if (email) updateEmployeeValues.email = email;
      if (phone) updateEmployeeValues.phone = phone;
      if (hire_date) updateEmployeeValues.hire_date = hire_date;
      if (department) updateEmployeeValues.department = department;
      if (job_title) updateEmployeeValues.job_title = job_title;
      if (manager_id) updateEmployeeValues.manager_id = manager_id;
      if (base_salary) updateEmployeeValues.base_salary = base_salary;
      if (allowance) updateEmployeeValues.allowance = allowance;
      if (status !== undefined) updateEmployeeValues.status = status;
      if (em_id) updateEmployeeValues.em_id = em_id;
      if (employee_dob) updateEmployeeValues.employee_dob = employee_dob;
      if (employee_address) updateEmployeeValues.employee_address = employee_address;
      if (bank_name) updateEmployeeValues.bank_name = bank_name;
      if (bank_account_no) updateEmployeeValues.bank_account_no = bank_account_no;
      if (ifsc_no) updateEmployeeValues.ifsc_no = ifsc_no;
      if (pf_account_no) updateEmployeeValues.pf_account_no = pf_account_no;
      if (city_id) updateEmployeeValues.city_id = city_id;
      if (employee_designation_id) updateEmployeeValues.employee_designation_id = employee_designation_id;
      if (department_id) updateEmployeeValues.department_id = department_id;
      if (date_of_joining) updateEmployeeValues.date_of_joining = date_of_joining;

      const affectedRows = await updateData("em_employees", updateEmployeeValues, `employee_id = ${id}`);
      if (affectedRows === 0) {
        return res.status(404).json({ success: false, message: "Employee not found or no changes made" });
      }

      res.status(200).json({ success: true, message: "Employee updated successfully", data: affectedRows });

    } catch (error) {
      console.error("Error in updateEmployee:", error.message);
      res.status(500).json({
        success: false,
        message: "Unable to update employee",
        error: error.message,
      });
    }
  };


  deleteEmployee = async (req, res) => {
    try {
      const { id } = req.params; // employee_id

      // Fetch the employee record to get the associated user_id
      const employee = await selectOneData("em_employees",'*', `employee_id = ${id}`);
      if (!employee) {
        return res.status(404).json({ success: false, message: "Employee not found" });
      }
      const user_id = employee.user_id;

      // Delete employee record
      const deletedEmployeeRows = await deleteData("em_employees", `employee_id = ${id}`);
      if (deletedEmployeeRows === 0) {
        return res.status(404).json({ success: false, message: "Employee not found or already deleted" });
      }

      // Delete associated user record
      const deletedUserRows = await deleteData("users", `id = ${user_id}`);
      if (deletedUserRows === 0) {
        console.warn(`User with ID ${user_id} not found while deleting employee`);
      }

      res.status(200).json({ success: true, message: "Employee and user deleted successfully" });
    } catch (error) {
      console.error("Error in deleteEmployee:", error.message);
      res.status(500).json({ success: false, message: "Unable to delete employee and user", error: error.message });
    }
  };

}

module.exports = new EmployeeController();