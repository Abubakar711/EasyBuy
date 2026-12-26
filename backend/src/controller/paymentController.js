// import { createPaymentIntent } from "../services/paymentService.js";

// export async function createPaymentIntentController(req, res) {
//   try {
//     const { amount } = req.body;

//     if (!amount) {
//       return res.status(400).json({ error: "Amount is required" });
//     }

//     const paymentIntent = await createPaymentIntent(amount);

//     return res.json({
//       clientSecret: paymentIntent.client_secret,
//     });
//   } catch (error) {
//     console.error("Payment Error:", error);
//     return res.status(500).json({ error: error.message });
//   }
// }
