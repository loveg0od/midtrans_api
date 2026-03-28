import axios from "axios";
import express from "express";

const router = express.Router();
router.post("/create-payment", async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    const config = {
      authorization: `Basic ${Buffer.from(process.env.MID_SERVER_KEY + ":").toString("base64")}`,
    };

    const data = {
      transaction_details: { order_id: orderId, gross_amount: amount },
      credit_card: { secure: true },
    };

    const response = await axios.post(
      `https://app.sandbox.midtrans.com/snap/v1/transactions`,
      data,
      { headers: config },
    );

    res.status(201).json(response.data);
  } catch (error) {
    console.log(error);
  }
});

export default router;
