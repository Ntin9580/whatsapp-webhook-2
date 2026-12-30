const express = require("express");

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

// Health check route
app.get("/health", (req, res) => {
    res.status(200).send("WhatsApp Webhook Server is running!");
});

// Meta webhook verification
app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const challenge = req.query["hub.challenge"];
    const token = req.query["hub.verify_token"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
        console.log("WEBHOOK VERIFIED");

        return res.status(200).send(challenge);
    }

    console.log("Webhook verification failed");

    return res.sendStatus(403);
});

// Receive webhook events
app.post("/webhook", (req, res) => {
    const timestamp = new Date().toISOString();

    console.log(`Webhook received: ${timestamp}`);

    console.log(JSON.stringify(req.body, null, 2));

    res.sendStatus(200);
});

// Start server
app.listen(PORT, () => {
    console.log(`WhatsApp Webhook Server running on port ${PORT}`);
});