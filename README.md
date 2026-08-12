# Mayur - AI Collections Voicebot for Kapture Finance

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Vapi.ai](https://img.shields.io/badge/Vapi.ai-Voice_Agent-blue?style=for-the-badge)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?style=for-the-badge&logo=openai&logoColor=white)

## Project Overview
**"Mayur"** is an autonomous, AI-powered Outbound Collections Voicebot built for **Kapture Finance**. It is designed to proactively call customers (e.g., Shiva Shetty), securely authenticate their identity, gracefully negotiate overdue EMI payments, and dynamically log actions directly to a backend system using real-time API webhooks. 

The bot strictly enforces compliance protocols, ensuring **Zero-Debt-Disclosure** before successful user authentication.

---

## Key Features
* **Strict State Machine Compliance:** Ensures the call flow (Greeting ➔ Authentication ➔ Negotiation ➔ Wrap-up) follows a rigid and legally compliant sequence.
* **Secure Authentication:** Verifies the user via the last 4 digits of their PAN card or Birth Year before revealing any sensitive financial details.
* **Real-Time Webhook Integration:** Seamlessly communicates with a custom Node.js backend to execute actions like logging promises to pay and triggering SMS payment links.
* **Ultra-Low Latency:** Powered by Deepgram (Transcriber) and ElevenLabs (Voice) for a fluid, human-like conversational experience.
* **Empathy & Resolution:** Programmed to negotiate firmly but politely, handling disputes, financial hardship claims, and already-paid scenarios without breaking character.

---

## Architecture & Tech Stack
| Component | Technology Used |
| :--- | :--- |
| **Voice Orchestration** | Vapi.ai |
| **LLM (The Brain)** | OpenAI `gpt-4o` *(Temperature: 0.1 for high compliance)* |
| **Speech-to-Text (STT)** | Deepgram `nova-2` |
| **Text-to-Speech (TTS)** | ElevenLabs *(Professional Voice)* |
| **Backend Server** | Node.js, Express.js |
| **Tunneling** | Tunnelmole *(Exposing local server to Vapi webhooks)* |

---

## Custom Webhook Tools
The bot utilizes 4 custom JSON schema tools that send POST requests to the backend:

1. `verify_customer`: Validates the PAN/DOB before proceeding with the call.
2. `log_promise_to_pay`: Logs the agreed payment date and numeric amount into the database.
3. `send_payment_link`: Triggers an instant SMS/WhatsApp payment link to the customer.
4. `mark_disposition`: Logs the final state of the call (e.g., `PTP_AGREED`, `ALREADY_PAID`, `DISPUTED`).

---

## How to Run Locally

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/Kapture-Voicebot-Assignment.git](https://github.com/your-username/Kapture-Voicebot-Assignment.git)
cd Kapture-Voicebot-Assignment