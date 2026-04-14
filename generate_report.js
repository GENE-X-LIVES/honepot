const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, HeadingLevel, PageBreak } = require("docx");
const fs = require("fs");

// Helper functions
function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({ heading: level, spacing: { before: 300, after: 150 }, children: [new TextRun({ text, bold: true })] });
}

function h2(text) { return heading(text, HeadingLevel.HEADING_2); }
function h3(text) { return heading(text, HeadingLevel.HEADING_3); }

function para(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text, size: 24, ...opts })]
  });
}

function boldPara(text) { return para(text, { bold: true }); }

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 24 })]
  });
}

function makeTable(headers, rows) {
  const borderStyle = { style: BorderStyle.SINGLE, size: 1, color: "999999" };
  const borders = { top: borderStyle, bottom: borderStyle, left: borderStyle, right: borderStyle };

  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(h => new TableCell({
      borders,
      shading: { fill: "1e293b" },
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 22, color: "FFFFFF" })] })],
      width: { size: Math.floor(10000 / headers.length), type: WidthType.DXA }
    }))
  });

  const dataRows = rows.map(row => new TableRow({
    children: row.map(cell => new TableCell({
      borders,
      children: [new Paragraph({ children: [new TextRun({ text: String(cell), size: 22 })] })],
    }))
  }));

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, ...dataRows]
  });
}

function codeBlock(lines) {
  return lines.map(line => new Paragraph({
    spacing: { after: 0 },
    shading: { fill: "f1f5f9" },
    children: [new TextRun({ text: line, font: "Consolas", size: 20 })]
  }));
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()] });
}

// ─── BUILD DOCUMENT ───

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Calibri", size: 24 } }
    }
  },
  sections: [{
    properties: {
      page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } }
    },
    children: [

      // ========== TITLE PAGE ==========
      new Paragraph({ spacing: { before: 4000 }, alignment: AlignmentType.CENTER, children: [] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "Banking Management System", bold: true, size: 52 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: "(BankFlow)", size: 36, color: "059669", bold: true })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [new TextRun({ text: "Project Report", size: 32, italics: true, color: "64748b" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 100 }, children: [new TextRun({ text: "A Full-Stack Web Application for Banking Operations", size: 24 })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 1500 }, children: [new TextRun({ text: "Built with React.js | Node.js | Express.js | MySQL", size: 22, color: "64748b" })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "April 2026", size: 24, bold: true })] }),

      pageBreak(),

      // ========== TABLE OF CONTENTS ==========
      heading("Table of Contents"),
      makeTable(
        ["S.No", "Chapter", "Page No."],
        [
          ["1", "Abstract", "3"],
          ["2", "Introduction", "4"],
          ["3", "System Analysis", "5"],
          ["3.1", "Existing System", "5"],
          ["3.2", "Proposed System", "5"],
          ["3.3", "Feasibility Study", "6"],
          ["4", "Features and Functionalities", "6"],
          ["4.1", "Dashboard Module", "6"],
          ["4.2", "Customer Management Module", "7"],
          ["4.3", "Officer Management Module", "7"],
          ["4.4", "Transaction Management Module", "8"],
          ["4.5", "Receipt Management Module", "8"],
          ["4.6", "Branch Management Module", "9"],
          ["4.7", "Teller Authentication Module", "9"],
          ["5", "Advantages of the System", "10"],
          ["6", "System Design", "10"],
          ["7", "Entity Relationship Diagram", "11"],
          ["8", "Relational Database Design", "11"],
          ["9", "Implementation Tools", "13"],
          ["10", "SQL Queries", "13"],
          ["11", "Conclusion", "15"],
          ["12", "References", "15"],
        ]
      ),

      pageBreak(),

      // ========== ABSTRACT ==========
      heading("Abstract"),
      para("The Banking Management System (BankFlow) is a full-stack web application designed to digitize and streamline the core operations of a banking institution. Built using React.js for the frontend and Node.js (Express) for the backend with a MySQL relational database, the system provides a centralized platform for managing customers, bank officers, financial transactions, receipts, branches, and teller authentication."),
      para("The system replaces traditional paper-based banking record-keeping with an intuitive, responsive web interface that enables authorized bank tellers to perform day-to-day operations such as registering new customers, assigning officers to branches, creating and tracking financial transactions, generating receipts, and monitoring overall banking metrics through a real-time dashboard."),
      para("Key highlights include a role-based teller authentication system, real-time search and filtering across all modules, automatic receipt generation with printable invoices, soft-delete transaction completion for audit trail preservation, and a live dashboard that aggregates real-time statistics from the database including total customers, officers, active transactions, and cumulative transaction amounts."),
      para("The application follows a three-tier architecture (Presentation → Business Logic → Data) ensuring separation of concerns, maintainability, and scalability. The RESTful API design enables future integration with mobile applications and third-party banking services."),

      pageBreak(),

      // ========== INTRODUCTION ==========
      heading("Chapter 1: Introduction"),
      para("Banking institutions handle massive volumes of daily operations including customer registration, officer assignments, financial transactions, and receipt generation. Manual handling of these operations is error-prone, time-consuming, and lacks real-time visibility into banking metrics."),
      para("The BankFlow Banking Management System is developed to address these challenges by providing a modern, web-based solution that centralizes all banking operations into a single, easy-to-use platform. The system enables bank tellers to efficiently manage customers, officers, transactions, and branches while maintaining a complete digital audit trail."),
      boldPara("Objectives:"),
      bullet("To automate the core banking operations including customer management, transaction processing, and receipt generation."),
      bullet("To provide a real-time dashboard for monitoring key banking metrics."),
      bullet("To implement secure teller-based authentication for controlled access."),
      bullet("To maintain a relational database ensuring data integrity through foreign key constraints."),
      bullet("To enable search and filtering capabilities for quick data retrieval across all modules."),

      pageBreak(),

      // ========== SYSTEM ANALYSIS ==========
      heading("Chapter 2: System Analysis"),

      h2("2.1 Existing System"),
      para("In the existing manual system:"),
      bullet("Customer records are maintained in physical registers and ledgers."),
      bullet("Transaction details are written on paper forms, making retrieval slow and error-prone."),
      bullet("Receipt generation is done manually with carbon copies, leading to duplication errors."),
      bullet("There is no centralized dashboard to view banking performance metrics."),
      bullet("Officer-to-branch assignments are tracked informally, creating management confusion."),
      bullet("Data is vulnerable to loss from fire, theft, or natural disasters."),

      h3("Disadvantages of the Existing System"),
      bullet("Time-consuming manual data entry and retrieval"),
      bullet("High probability of human errors in calculations"),
      bullet("No backup or disaster recovery mechanism"),
      bullet("Difficulty in generating reports and statistics"),
      bullet("Lack of search functionality across records"),
      bullet("No access control — anyone can view or modify records"),

      h2("2.2 Proposed System"),
      para("The proposed BankFlow system addresses all the above limitations through:"),
      bullet("Digital record management for customers, officers, transactions, and receipts"),
      bullet("Automated calculations for total transaction amounts using SQL aggregation"),
      bullet("MySQL database with foreign key constraints ensuring referential integrity"),
      bullet("Real-time dashboard showing live statistics fetched from the database"),
      bullet("Search and filter functionality on customer, officer, and transaction tables"),
      bullet("Teller-based authentication preventing unauthorized access"),
      bullet("Soft-delete mechanism for transactions, preserving audit trails"),

      h2("2.3 Feasibility Study"),
      makeTable(
        ["Feasibility Type", "Assessment"],
        [
          ["Technical Feasibility", "The system uses widely available technologies — React.js, Node.js, Express.js, and MySQL — all free, open-source, and well-documented. No specialized hardware is required."],
          ["Economic Feasibility", "All tools used are free and open-source. The system can run on any standard computer, making it highly cost-effective."],
          ["Operational Feasibility", "The intuitive web interface requires minimal training. Tellers familiar with basic web browsing can operate the system immediately."],
          ["Schedule Feasibility", "The modular architecture allows incremental development. Core modules can be deployed in 2-3 weeks."],
        ]
      ),

      pageBreak(),

      // ========== FEATURES & FUNCTIONALITIES ==========
      heading("Chapter 3: Features and Functionalities"),

      h2("3.1 Dashboard Module"),
      para("The Dashboard is the landing page after successful login. It provides a bird's-eye view of the entire banking system through four real-time metric cards:"),
      makeTable(
        ["Metric Card", "Description", "Data Source"],
        [
          ["Total Customers", "Displays the total number of registered customers", "SELECT COUNT(*) FROM customers"],
          ["Bank Officers", "Shows the total number of bank officers across all branches", "SELECT COUNT(*) FROM officers"],
          ["Transactions", "Total transactions created (both active and completed)", "SELECT COUNT(*) FROM transactions"],
          ["Total Amount", "Sum of all receipt amounts in ₹, calculated in real-time", "SELECT COALESCE(SUM(amount), 0) FROM receipts"],
        ]
      ),
      para("Key Features: Real-time data fetched on every page load. Responsive grid layout (4 columns desktop, 2 tablet, 1 mobile). Welcome message with emoji indicators. Auto-refresh on navigation."),

      h2("3.2 Customer Management Module"),
      para("The Customer module enables tellers to register new bank customers and view the complete customer database."),
      makeTable(
        ["Field", "Type", "Required", "Description"],
        [
          ["c_name", "VARCHAR(100)", "Yes", "Full name of the customer"],
          ["gender", "VARCHAR(10)", "No", "Gender (Male/Female/Other) — dropdown selection"],
          ["age", "INT", "No", "Age of the customer"],
          ["phone", "VARCHAR(20)", "No", "Contact phone number"],
          ["address", "VARCHAR(255)", "No", "Full residential address"],
        ]
      ),
      para("Key Features: Two-column add form with validation. Customer table with ID, Name, Gender, Age, Phone, Address. Live search bar filtering by name, phone, or address. Auto-refresh after adding a new customer."),

      h2("3.3 Officer Management Module"),
      para("The Officer module manages bank employees assigned to specific branches."),
      makeTable(
        ["Field", "Type", "Required", "Description"],
        [
          ["officer_name", "VARCHAR(100)", "Yes", "Full name of the officer"],
          ["designation", "VARCHAR(100)", "No", "Job title (e.g., Branch Manager, Loan Officer, Clerk)"],
          ["phone", "VARCHAR(20)", "No", "Contact phone number"],
          ["branch_id", "INT (FK)", "Yes", "Branch assignment — dropdown populated from branches table"],
        ]
      ),
      para("Key Features: Dynamic branch dropdown from branches table. LEFT JOIN query shows branch name instead of ID. Live search by name, designation, or branch. Auto-refresh after adding."),

      pageBreak(),

      h2("3.4 Transaction Management Module"),
      para("The Transaction module is the core operational module where financial transactions are created, receipts are generated, and transactions are marked as completed."),
      makeTable(
        ["Field", "Type", "Required", "Description"],
        [
          ["customer_id", "INT (FK)", "Yes", "Customer involved — dropdown from customers table"],
          ["officer_id", "INT (FK)", "Yes", "Handling officer — dropdown from officers table"],
          ["transaction_date", "DATE", "Yes", "Date of the transaction"],
          ["transaction_time", "TIME", "Yes", "Time of the transaction"],
          ["is_completed", "BOOLEAN", "Auto", "Defaults to FALSE; set TRUE on completion"],
        ]
      ),
      para("Key Features: Create Transaction form with dynamic dropdowns. Active Transactions table shows only is_completed = FALSE. Receipt Button generates 6-digit receipt number and saves to receipts table. Complete Button performs soft-delete (sets is_completed = TRUE). Live search by customer or officer name."),

      h2("3.5 Receipt Management Module"),
      para("The Receipt module displays all generated receipts and provides a detailed printable receipt modal."),
      makeTable(
        ["Column", "Description"],
        [
          ["Transaction ID", "Links back to the originating transaction"],
          ["Receipt No", "Unique 6-digit receipt number (auto-generated)"],
          ["Customer", "Customer name (fetched via JOIN)"],
          ["Amount", "Transaction amount in ₹ (highlighted in green)"],
          ["Date", "Transaction date"],
          ["Actions", "'View' button to open the full receipt modal"],
        ]
      ),
      para("Key Features: Receipt table with multi-table JOIN data. Professional branded modal with BankFlow logo, customer/officer details, and highlighted total amount. Print Receipt button using window.print() for physical printing."),

      h2("3.6 Branch Management Module"),
      para("The Branch module manages the different physical locations/branches of the bank."),
      para("Features: Simple single-field form to add branches. Branch table displays ID and Name. New branches instantly appear in the Officer module's branch dropdown."),

      h2("3.7 Teller Authentication Module"),
      para("The Teller module handles login authentication and displays registered tellers."),
      makeTable(
        ["Field", "Type", "Required", "Description"],
        [
          ["t_id", "INT", "Yes", "Unique teller ID (e.g., 101)"],
          ["t_name", "VARCHAR(100)", "Yes", "Teller's name (e.g., Admin)"],
        ]
      ),
      para("Features: Branded BankFlow login portal with gradient background. Validates against tellers table. Session persistence via localStorage. Inline error display. Default credentials hint (ID: 101, Name: Admin)."),

      pageBreak(),

      // ========== ADVANTAGES ==========
      heading("Chapter 4: Advantages of the System"),
      makeTable(
        ["#", "Advantage", "Description"],
        [
          ["1", "Centralized Data Management", "All banking data stored in a single MySQL database with relational integrity."],
          ["2", "Real-Time Analytics", "Dashboard calculates live statistics directly from the database."],
          ["3", "Data Integrity", "Foreign key constraints ensure transactions reference valid customers/officers."],
          ["4", "Audit Trail", "Soft-delete preserves completed transactions for auditing."],
          ["5", "Search & Filter", "Live search on Customers, Officers, Transactions for instant retrieval."],
          ["6", "Scalability", "RESTful API allows easy addition of modules and mobile integration."],
          ["7", "Cost Effective", "Built entirely with free, open-source technologies."],
          ["8", "User Friendly", "Clean UI with forms, dropdowns, visual feedback, and emojis."],
          ["9", "Cross-Platform", "Web-based, runs on any device with a modern browser."],
          ["10", "Secure Access", "Teller-based authentication prevents unauthorized access."],
        ]
      ),

      pageBreak(),

      // ========== SYSTEM DESIGN ==========
      heading("Chapter 5: System Design"),

      h2("5.1 System Architecture (Three-Tier)"),
      makeTable(
        ["Tier", "Technology", "Role"],
        [
          ["Presentation", "React.js, TailwindCSS", "User interface, forms, tables, modals, routing"],
          ["Business Logic", "Node.js, Express.js", "REST API endpoints, request validation, CORS handling"],
          ["Data", "MySQL 8.0", "Persistent storage, relational integrity, SQL queries"],
        ]
      ),

      para(""),
      para("Architecture Flow: React.js Frontend (localhost:3000) sends HTTP requests via Axios to the Node.js + Express.js REST API Server (localhost:8000), which executes SQL queries against the MySQL Database (banking_db, port 3306) using mysql2/promise driver. Results flow back as JSON responses to the frontend."),

      h2("5.2 Data Flow"),
      para("The Bank Teller interacts with the system through the following data flows:"),
      bullet("Login: Sends t_id and t_name → System validates against tellers table → Returns success/failure"),
      bullet("Add/View Customer: Sends customer data → System inserts into customers table → Returns updated list"),
      bullet("Add/View Officer: Sends officer data with branch_id → System inserts with FK → Returns list with JOIN"),
      bullet("Create Transaction: Sends customer_id, officer_id, date, time → System inserts → Returns active list"),
      bullet("Generate Receipt: Sends transaction_id, amount → System generates receipt_number → Saves to receipts"),
      bullet("Complete Transaction: Sends transaction_id → System sets is_completed = TRUE → Removes from active view"),
      bullet("Dashboard: System runs COUNT and SUM queries → Returns aggregated stats as JSON"),

      pageBreak(),

      // ========== ER DIAGRAM ==========
      heading("Chapter 6: Entity Relationship (ER) Diagram"),

      para("The ER diagram consists of 6 entities with the following relationships:"),

      h3("Entities and Attributes"),
      bullet("TELLERS: t_id (PK), t_name"),
      bullet("BRANCHES: branch_id (PK), branch_name"),
      bullet("CUSTOMERS: customer_id (PK), c_name, gender, age, phone, address"),
      bullet("OFFICERS: officer_id (PK), officer_name, designation, phone, branch_id (FK)"),
      bullet("TRANSACTIONS: transaction_id (PK), customer_id (FK), officer_id (FK), transaction_date, transaction_time, is_completed"),
      bullet("RECEIPTS: receipt_id (PK), transaction_id (FK), receipt_number, amount"),

      h3("Relationships"),
      makeTable(
        ["Entity 1", "Relationship", "Entity 2", "Cardinality", "Description"],
        [
          ["BRANCHES", "has", "OFFICERS", "1 : N", "One branch can have many officers"],
          ["CUSTOMERS", "makes", "TRANSACTIONS", "1 : N", "One customer can make many transactions"],
          ["OFFICERS", "handles", "TRANSACTIONS", "1 : N", "One officer can handle many transactions"],
          ["TRANSACTIONS", "generates", "RECEIPTS", "1 : N", "One transaction can generate multiple receipts"],
          ["TELLERS", "—", "—", "Independent", "Tellers are independent authentication entities"],
        ]
      ),

      pageBreak(),

      // ========== RELATIONAL DB DESIGN ==========
      heading("Chapter 7: Relational Database Design"),
      para("Database Name: banking_db"),

      h2("Table 1: tellers"),
      makeTable(
        ["Column Name", "Data Type", "Constraint", "Description"],
        [
          ["t_id", "INT", "PRIMARY KEY, AUTO_INCREMENT", "Unique teller identifier"],
          ["t_name", "VARCHAR(100)", "NOT NULL", "Name of the teller"],
        ]
      ),

      h2("Table 2: branches"),
      makeTable(
        ["Column Name", "Data Type", "Constraint", "Description"],
        [
          ["branch_id", "INT", "PRIMARY KEY, AUTO_INCREMENT", "Unique branch identifier"],
          ["branch_name", "VARCHAR(100)", "NOT NULL", "Name of the bank branch"],
        ]
      ),

      h2("Table 3: customers"),
      makeTable(
        ["Column Name", "Data Type", "Constraint", "Description"],
        [
          ["customer_id", "INT", "PRIMARY KEY, AUTO_INCREMENT", "Unique customer identifier"],
          ["c_name", "VARCHAR(100)", "NOT NULL", "Full name of the customer"],
          ["gender", "VARCHAR(10)", "—", "Gender (Male/Female/Other)"],
          ["age", "INT", "—", "Age of the customer"],
          ["phone", "VARCHAR(20)", "—", "Contact phone number"],
          ["address", "VARCHAR(255)", "—", "Residential address"],
        ]
      ),

      h2("Table 4: officers"),
      makeTable(
        ["Column Name", "Data Type", "Constraint", "Description"],
        [
          ["officer_id", "INT", "PRIMARY KEY, AUTO_INCREMENT", "Unique officer identifier"],
          ["officer_name", "VARCHAR(100)", "NOT NULL", "Full name of the officer"],
          ["designation", "VARCHAR(100)", "—", "Job title (Manager, Clerk, etc.)"],
          ["phone", "VARCHAR(20)", "—", "Contact phone number"],
          ["branch_id", "INT", "FOREIGN KEY → branches(branch_id)", "Branch the officer belongs to"],
        ]
      ),

      h2("Table 5: transactions"),
      makeTable(
        ["Column Name", "Data Type", "Constraint", "Description"],
        [
          ["transaction_id", "INT", "PRIMARY KEY, AUTO_INCREMENT", "Unique transaction identifier"],
          ["customer_id", "INT", "FK → customers(customer_id), NOT NULL", "Customer in the transaction"],
          ["officer_id", "INT", "FK → officers(officer_id), NOT NULL", "Officer handling the transaction"],
          ["transaction_date", "DATE", "NOT NULL", "Date of the transaction"],
          ["transaction_time", "TIME", "NOT NULL", "Time of the transaction"],
          ["is_completed", "BOOLEAN", "DEFAULT FALSE", "Completion status (soft-delete flag)"],
        ]
      ),

      h2("Table 6: receipts"),
      makeTable(
        ["Column Name", "Data Type", "Constraint", "Description"],
        [
          ["receipt_id", "INT", "PRIMARY KEY, AUTO_INCREMENT", "Unique receipt identifier"],
          ["transaction_id", "INT", "FK → transactions(transaction_id), NOT NULL", "Linked transaction"],
          ["receipt_number", "INT", "NOT NULL", "6-digit auto-generated receipt number"],
          ["amount", "DECIMAL(10,2)", "NOT NULL", "Transaction amount in INR (₹)"],
        ]
      ),

      pageBreak(),

      // ========== IMPLEMENTATION TOOLS ==========
      heading("Chapter 8: Implementation Tools"),
      makeTable(
        ["Category", "Tool/Technology", "Version", "Purpose"],
        [
          ["Frontend Framework", "React.js", "19.2.4", "Component-based UI development"],
          ["Frontend Routing", "React Router DOM", "7.13.1", "Client-side page routing and navigation"],
          ["HTTP Client", "Axios", "1.13.5", "HTTP requests from frontend to backend API"],
          ["CSS Framework", "TailwindCSS", "3.4.19", "Utility-first CSS for responsive styling"],
          ["Backend Runtime", "Node.js", "22.22.0", "JavaScript runtime for the server"],
          ["Backend Framework", "Express.js", "5.2.1", "REST API framework for routing and middleware"],
          ["Database", "MySQL", "8.0", "Relational database management system"],
          ["DB Driver", "mysql2/promise", "3.18.0", "Async MySQL driver with Promise support"],
          ["Environment Config", "dotenv", "17.3.1", "Loading environment variables from .env file"],
          ["CORS Middleware", "cors", "2.8.6", "Enabling Cross-Origin Resource Sharing"],
          ["Dev Server", "Nodemon", "3.1.14", "Auto-restarting server on file changes"],
          ["Code Editor", "VS Code", "—", "Writing and editing source code"],
          ["Browser", "Google Chrome", "Latest", "Testing and running the web application"],
          ["OS", "Windows 10/11", "—", "Development and deployment platform"],
        ]
      ),

      pageBreak(),

      // ========== SQL QUERIES ==========
      heading("Chapter 9: SQL Queries"),

      h2("9.1 Database and Table Creation"),
      ...codeBlock([
        "CREATE DATABASE IF NOT EXISTS banking_db;",
        "USE banking_db;",
        "",
        "CREATE TABLE IF NOT EXISTS tellers (",
        "  t_id INT PRIMARY KEY AUTO_INCREMENT,",
        "  t_name VARCHAR(100) NOT NULL",
        ");",
        "",
        "CREATE TABLE IF NOT EXISTS branches (",
        "  branch_id INT PRIMARY KEY AUTO_INCREMENT,",
        "  branch_name VARCHAR(100) NOT NULL",
        ");",
        "",
        "CREATE TABLE IF NOT EXISTS customers (",
        "  customer_id INT PRIMARY KEY AUTO_INCREMENT,",
        "  c_name VARCHAR(100) NOT NULL,",
        "  gender VARCHAR(10),",
        "  age INT,",
        "  phone VARCHAR(20),",
        "  address VARCHAR(255)",
        ");",
        "",
        "CREATE TABLE IF NOT EXISTS officers (",
        "  officer_id INT PRIMARY KEY AUTO_INCREMENT,",
        "  officer_name VARCHAR(100) NOT NULL,",
        "  designation VARCHAR(100),",
        "  phone VARCHAR(20),",
        "  branch_id INT,",
        "  FOREIGN KEY (branch_id) REFERENCES branches(branch_id)",
        ");",
        "",
        "CREATE TABLE IF NOT EXISTS transactions (",
        "  transaction_id INT PRIMARY KEY AUTO_INCREMENT,",
        "  customer_id INT NOT NULL,",
        "  officer_id INT NOT NULL,",
        "  transaction_date DATE NOT NULL,",
        "  transaction_time TIME NOT NULL,",
        "  is_completed BOOLEAN DEFAULT FALSE,",
        "  FOREIGN KEY (customer_id) REFERENCES customers(customer_id),",
        "  FOREIGN KEY (officer_id) REFERENCES officers(officer_id)",
        ");",
        "",
        "CREATE TABLE IF NOT EXISTS receipts (",
        "  receipt_id INT PRIMARY KEY AUTO_INCREMENT,",
        "  transaction_id INT NOT NULL,",
        "  receipt_number INT NOT NULL,",
        "  amount DECIMAL(10,2) NOT NULL,",
        "  FOREIGN KEY (transaction_id) REFERENCES transactions(transaction_id)",
        ");",
      ]),

      h2("9.2 Data Insertion Queries"),
      ...codeBlock([
        "INSERT INTO tellers (t_id, t_name) VALUES (101, 'Admin');",
        "",
        "INSERT INTO branches (branch_name) VALUES",
        "  ('Main Branch'), ('Downtown Branch'), ('Airport Road Branch');",
        "",
        "INSERT INTO officers (officer_name, designation, phone, branch_id) VALUES",
        "  ('Rajesh Kumar', 'Branch Manager', '9876543210', 1),",
        "  ('Priya Sharma', 'Loan Officer', '9876543211', 2),",
        "  ('Amit Verma', 'Clerk', '9876543212', 3);",
        "",
        "INSERT INTO customers (c_name, gender, age, phone, address) VALUES",
        "  ('Anita Desai', 'Female', 34, '9988776655', '12 MG Road, Mumbai'),",
        "  ('Vikram Singh', 'Male', 45, '9988776656', '45 Park Street, Delhi'),",
        "  ('Neha Patel', 'Female', 28, '9988776657', '78 Lake View, Bangalore');",
      ]),

      h2("9.3 Data Retrieval Queries"),
      ...codeBlock([
        "-- Login Authentication",
        "SELECT * FROM tellers WHERE t_id = ? AND t_name = ?;",
        "",
        "-- Get All Customers",
        "SELECT * FROM customers;",
        "",
        "-- Get Officers with Branch Name (JOIN)",
        "SELECT o.*, b.branch_name",
        "FROM officers o",
        "LEFT JOIN branches b ON o.branch_id = b.branch_id;",
        "",
        "-- Get Active Transactions (Multi-table JOIN)",
        "SELECT t.transaction_id, t.transaction_date,",
        "  t.transaction_time, c.c_name, o.officer_name",
        "FROM transactions t",
        "JOIN customers c ON t.customer_id = c.customer_id",
        "JOIN officers o ON t.officer_id = o.officer_id",
        "WHERE t.is_completed = FALSE",
        "ORDER BY t.transaction_id DESC;",
        "",
        "-- Get Receipts with Full Details (4-table JOIN)",
        "SELECT r.receipt_number, r.amount, t.transaction_id,",
        "  c.c_name, o.officer_name, t.transaction_date",
        "FROM receipts r",
        "JOIN transactions t ON r.transaction_id = t.transaction_id",
        "JOIN customers c ON t.customer_id = c.customer_id",
        "JOIN officers o ON t.officer_id = o.officer_id;",
      ]),

      h2("9.4 Dashboard Statistics Queries"),
      ...codeBlock([
        "SELECT COUNT(*) FROM customers;",
        "SELECT COUNT(*) FROM officers;",
        "SELECT COUNT(*) FROM transactions;",
        "SELECT COALESCE(SUM(amount), 0) AS total FROM receipts;",
      ]),

      h2("9.5 Update and Delete Queries"),
      ...codeBlock([
        "-- Soft Delete (Mark Transaction as Completed)",
        "UPDATE transactions SET is_completed = TRUE",
        "WHERE transaction_id = ?;",
        "",
        "-- Full Data Reset",
        "SET FOREIGN_KEY_CHECKS = 0;",
        "TRUNCATE TABLE receipts;",
        "TRUNCATE TABLE transactions;",
        "TRUNCATE TABLE customers;",
        "TRUNCATE TABLE officers;",
        "TRUNCATE TABLE tellers;",
        "SET FOREIGN_KEY_CHECKS = 1;",
        "INSERT INTO tellers (t_id, t_name) VALUES (101, 'Admin');",
      ]),

      pageBreak(),

      // ========== CONCLUSION ==========
      heading("Chapter 10: Conclusion"),
      para("The Banking Management System (BankFlow) successfully demonstrates how modern web technologies can be leveraged to automate and digitize core banking operations. The system provides a complete, functional solution that covers the entire banking workflow from customer registration to transaction processing to receipt generation."),

      h2("Key Achievements"),
      bullet("Full CRUD Operations: All seven modules support complete Create, Read, Update, and Delete operations through a clean REST API."),
      bullet("Data Integrity: MySQL database enforces referential integrity through foreign key constraints, ensuring no orphaned records."),
      bullet("Real-Time Dashboard: Calculates metrics live from the database, ensuring always-accurate data."),
      bullet("Audit-Friendly Design: Soft-delete mechanism preserves completed transactions for auditing purposes."),
      bullet("Modern UI/UX: Professional interface with TailwindCSS, gradient backgrounds, emerald accents, hover animations, and branded receipt modal."),
      bullet("Scalable Architecture: Three-tier RESTful architecture allows easy horizontal scaling and future enhancements."),

      h2("Future Enhancements"),
      makeTable(
        ["Enhancement", "Description"],
        [
          ["Role-Based Access Control", "Add admin, manager, and teller roles with different permissions"],
          ["Transaction History", "Full history page with completed transactions and date filters"],
          ["Export to PDF/Excel", "Generate downloadable reports for any time period"],
          ["Email Notifications", "Send email receipts to customers after transactions"],
          ["Loan Management", "Track loan applications, approvals, EMIs, and repayments"],
          ["Mobile App", "React Native app consuming the same REST API"],
          ["Two-Factor Auth", "Enhanced security with OTP-based login"],
          ["Data Visualization", "Charts and graphs using Chart.js or Recharts"],
        ]
      ),

      para(""),
      para("The system serves as a solid foundation for a real-world banking application and demonstrates proficiency in full-stack web development, database design, REST API architecture, and modern UI frameworks."),

      pageBreak(),

      // ========== REFERENCES ==========
      heading("References"),
      bullet("React.js Official Documentation — https://react.dev"),
      bullet("Node.js Official Documentation — https://nodejs.org/docs"),
      bullet("Express.js Official Documentation — https://expressjs.com"),
      bullet("MySQL 8.0 Reference Manual — https://dev.mysql.com/doc/refman/8.0/en/"),
      bullet("TailwindCSS Documentation — https://tailwindcss.com/docs"),
      bullet("Axios HTTP Client — https://axios-http.com/docs/intro"),
      bullet("React Router Documentation — https://reactrouter.com"),
      bullet("MySQL2 NPM Package — https://www.npmjs.com/package/mysql2"),

    ]
  }]
});

// Generate and save
Packer.toBuffer(doc).then((buffer) => {
  const outputPath = "D:\\github\\hospital-management-system\\Banking_Management_System_Report.docx";
  fs.writeFileSync(outputPath, buffer);
  console.log(`\n✅ DOCX file generated successfully!`);
  console.log(`   Location: ${outputPath}`);
});
