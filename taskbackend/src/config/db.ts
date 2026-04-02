import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "T@run123",
  database: "taskmanager",
});

db.connect((err) => {
  if (err) {
    console.log("DB error:", err);
  } else {
    console.log("Database connected");
  }
});