import express from "express";
import {
  transaction,
  getBalance,
  getTransactions,
} from "../controllers/wallet.controller.js";

import police from "../middleware/auth.middleware.js";

const router = express.Router();

// all wallet routes require login
router.use(police);

// transfer money
router.post("/transfer", transaction);

// get current balance
router.get("/balance", getBalance);

// get transaction history
router.get("/transactions", getTransactions);

export default router;
