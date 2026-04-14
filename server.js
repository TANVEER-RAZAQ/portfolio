require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors()); // Allow frontend to communicate with backend

// Setup Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // You can change this to your email provider (e.g., Yahoo, Outlook)
    auth: {
        user: process.env.EMAIL_USER, // Your email address from .env file
        pass: process.env.EMAIL_PASS  // Your app password from .env file
    }
});

// Contact Endpoint
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: "All fields are required." });
    }

    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to yourself
            replyTo: email,
            subject: `New Kinetic Five Dispatch from: ${name}`,
            text: `You have received a new contact form message.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
            html: `
                <h3>New Dispatch Received</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <br>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
            `,
        };

        // Send the email
        await transporter.sendMail(mailOptions);
        
        res.status(200).json({ success: "Dispatch sent successfully." });
    } catch (error) {
        console.error("Error sending email:", error);
        res.status(500).json({ error: "Transmission failed. Error establishing secure connection." });
    }
});

app.listen(PORT, () => {
    console.log(`Kinetic Five Backend is running on port ${PORT}`);
    console.log(`Make sure to configure your .env file with EMAIL_USER and EMAIL_PASS`);
});
