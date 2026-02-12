import client from "../db.js";

export const transaction = async (req, res) => {
  try {
    const senderId = req.user.id;

    const { receiverId, amount } = req.body;
    if (!amount || amount <= 0) {
      throw new Error("Invalid amount");
    }
    if (senderId === receiverId) {
      throw new Error("Cannot send to yourself");
    }

    await client.$transaction(async (tx) => {
      const sender = await tx.user.findUnique({
        where: { id: senderId },
      });

      if (!sender) throw new Error("Sender not found");

      const receiver = await tx.user.findUnique({
        where: { id: receiverId },
      });

      if (!receiver) throw new Error("Receiver not found");

      if (sender.balance < amount) {
        throw new Error("Insufficient balance");
      }

      await tx.user.update({
        where: { id: senderId },
        data: { balance: { decrement: amount } },
      });

      await tx.user.update({
        where: { id: receiverId },
        data: { balance: { increment: amount } },
      });

      await tx.transaction.create({
        data: { senderId, receiverId, amount },
      });
    });

    return res.status(200).json({
      message: "Amount transfer successful",
      success: true,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      success: false,
    });
  }
};

export const getBalance = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await client.user.findUnique({
      where: { id: userId },
      select: { balance: true },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      balance: user.balance,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const userId = req.user.id;

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const type = req.query.type; // sent | received | undefined

    const skip = (page - 1) * limit;

    let where = {};

    if (type === "sent") {
      where.senderId = userId;
    } else if (type === "received") {
      where.receiverId = userId;
    } else {
      where.OR = [{ senderId: userId }, { receiverId: userId }];
    }

    const total = await client.transaction.count({ where });

    const transactions = await client.transaction.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        sender: {
          select: { id: true, username: true },
        },
        receiver: {
          select: { id: true, username: true },
        },
      },
    });

    return res.status(200).json({
      success: true,
      page,
      totalPages: Math.ceil(total / limit),
      total,
      transactions,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
