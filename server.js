const express = require('express');
const app = express();

// JSON body parse cheyaniki
app.use(express.json());

// Main Webhook Endpoint for Vapi
app.post('/webhook', (req, res) => {
  try {
    const { message } = req.body;

    // Vapi nunci Tool Call vacchinappudu matrame idhi run avthundi
    if (message && message.type === 'tool-calls') {
      const toolCall = message.toolCalls[0];
      const { name, arguments: args } = toolCall.function;
      const callId = toolCall.id;

      console.log(`\n=================================`);
      console.log(`[VAPI TOOL CALL RECEIVED]: ${name}`);
      console.log(`[ARGUMENTS]:`, args);
      console.log(`=================================\n`);

      let result = {};

      switch (name) {
        // 1. Identity Verification Gate
        case 'verify_customer':
          // Mock verification check: '1234' or '1990' or '1995' vachina approve chestham
          if (args.auth_code === '1234' || args.auth_code === '1990' || args.auth_code === '1995') {
            result = { 
              verified: true, 
              message: "Identity verified successfully. Proceed to state debt details." 
            };
          } else {
            result = { 
              verified: false, 
              message: "Verification failed. Incorrect code provided." 
            };
          }
          break;

        // 2. Log Promise To Pay
        case 'log_promise_to_pay':
          result = {
            success: true,
            ptp_id: `PTP-${Math.floor(100000 + Math.random() * 900000)}`,
            confirmed_date: args.ptp_date,
            amount: args.amount,
            message: "Promise to pay recorded successfully in database."
          };
          break;

        // 3. Send Payment Link
        case 'send_payment_link':
          result = {
            success: true,
            message: `Payment portal link generated and sent via ${args.channel || 'SMS'} to registered mobile number.`
          };
          break;

        // 4. Mark Call Disposition
        case 'mark_disposition':
          result = {
            success: true,
            disposition_logged: args.status,
            notes: args.notes || "No extra notes",
            timestamp: new Date().toISOString()
          };
          break;

        default:
          result = { success: false, message: "Unknown function call" };
      }

      console.log(`[RESPONSE TO VAPI]:`, result);

      // Vapi expected response format
      return res.status(200).json({
        results: [
          {
            toolCallId: callId,
            result: JSON.stringify(result)
          }
        ]
      });
    }

    // Normal ping / event updates handling
    return res.status(200).json({ status: "acknowledged" });

  } catch (error) {
    console.error("[ERROR IN WEBHOOK]:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
});

// Health check endpoint (Local testing ki)
app.get('/', (req, res) => {
  res.send('Kapture Finance Voicebot Mock Backend is Running!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 Kapture Mock Webhook Server running on http://localhost:${PORT}`);
  console.log(`Waiting for Vapi tool calls...\n`);
});