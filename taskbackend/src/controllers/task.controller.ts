import { Request, Response } from "express";
import { db } from "../config/db";
import { v4 as uuidv4 } from "uuid";

export const createTask = (req: any, res: Response) => {
  const { title } = req.body;

  const userId = req.user.id;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const taskId = uuidv4();

  const query = "INSERT INTO tasks (id, title, user_id) VALUES (?, ?, ?)";

  db.query(query, [taskId, title, userId], (err) => {
    if (err) {

  console.log("DB ERROR:", err); // 👈 ADD THIS
      return res.status(500).json({ message: "Error creating task" });
    }

    res.status(201).json({ message: "Task created successfully" });
  });
};

export const getTasks = (req: any, res: Response) => {
  const userId = req.user.id;

  const { page = 1, limit = 5, status, search } = req.query;

  const offset = (Number(page) - 1) * Number(limit);

  let query = "SELECT * FROM tasks WHERE user_id = ?";
  const values: any[] = [userId];

  // 🔹 filter by status
  if (status !== undefined) {
    query += " AND status = ?";
    values.push(Number(status));
  }

  // 🔹 search by title
  if (search) {
    query += " AND title LIKE ?";
    values.push(`%${search}%`);
  }

  // 🔹 pagination
  query += " LIMIT ? OFFSET ?";
  values.push(Number(limit), offset);

  db.query(query, values, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Error fetching tasks" });
    }

    res.json({
      page: Number(page),
      limit: Number(limit),
      tasks: results,
    });
  });
};


export const updateTask = (req: any, res: Response) => {
  const { id } = req.params;
  const { title } = req.body;
  const userId = req.user.id;

  const query = `
    UPDATE tasks 
    SET title = ? 
    WHERE id = ? AND user_id = ?
  `;

  db.query(query, [title, id, userId], (err, result: any) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Error updating task" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task updated successfully" });
  });
};

export const deleteTask = (req: any, res: Response) => {
  const { id } = req.params;
  const userId = req.user.id;

  const query = "DELETE FROM tasks WHERE id = ? AND user_id = ?";

  db.query(query, [id, userId], (err, result: any) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting task" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  });
};


export const toggleTask = (req: any, res: Response) => {
  const { id } = req.params;
  const userId = req.user.id;

  const query = `
    UPDATE tasks 
    SET status = NOT status 
    WHERE id = ? AND user_id = ?
  `;

  db.query(query, [id, userId], (err, result: any) => {
    if (err) {
      return res.status(500).json({ message: "Error toggling task" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task status updated" });
  });
};