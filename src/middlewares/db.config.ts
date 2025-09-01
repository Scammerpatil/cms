import mysql from "mysql2/promise";

// Database Connection

const dbConfig = async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "cms",
    });
    // Create a table if not exists
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS Products (
      product_id    INT AUTO_INCREMENT PRIMARY KEY,
      product_name  VARCHAR(100) NOT NULL,
      product_desc  TEXT,
      status        ENUM('Draft', 'Published', 'Archived') DEFAULT 'Draft',
      created_by    VARCHAR(50) NOT NULL,
      created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_by    VARCHAR(50),
      updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      is_deleted    BOOLEAN DEFAULT FALSE
      );
    `;
    connection.query(createTableQuery);
    console.log("Connected to the Database");
    return connection;
  } catch (error) {
    console.log("Error: ", error);
  }
};

export default dbConfig;
