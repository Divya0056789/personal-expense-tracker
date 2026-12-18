
import express from "express";

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "../controllers/expenseController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// All expense routes require authentication
router.use(authMiddleware);

// Get all expenses
router.get("/", getExpenses);

// Add a new expense
router.post("/", addExpense);

// Update an existing expense
router.put("/:id", updateExpense);

// Delete an expense
router.delete("/:id", deleteExpense);

export default router;
