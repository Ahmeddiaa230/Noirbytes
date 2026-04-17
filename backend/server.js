const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static assets from the current directory (where css, images, js are located)
app.use(express.static(path.join(__dirname, '.')));

// Default route mapping to index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'html-pages', 'index.html'));
});

// Explicitly handle all other .html requests to fetch from /html-pages/ directory if needed
app.get('/:page.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'html-pages', `${req.params.page}.html`));
});

// Advanced API Route handling form submissions
app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'Please fill all required fields.' });
    }

    try {
        const smtpEmail = process.env.SMTP_EMAIL;
        const smtpPassword = process.env.SMTP_PASSWORD;

        // Fallback for logic testing when .env isn't populated
        if (!smtpEmail || !smtpPassword) {
            console.log("WARNING: SMTP credentials not set in .env. Treating as a successful mock submission.");
            console.log(`Received Message from ${name} (${email}): ${subject} - ${message}`);
            
            return res.status(200).json({ 
                success: true, 
                message: 'Message received via Mock API! Set up NodeMailer SMTP in .env to receive real emails.' 
            });
        }

        // Configure Nodemailer Transporter uses Gmail.
        let transporter = nodemailer.createTransport({
            service: 'gmail', // Or 'host: smtp.gmail.com', port: 587
            auth: {
                user: smtpEmail,
                pass: smtpPassword // App password from Google Account
            }
        });

        // Email Data
        let info = await transporter.sendMail({
            from: `"${name}" <${smtpEmail}>`, 
            to: smtpEmail, // Sending it directly to yourself
            subject: `New Portfolio Inquiry: ${subject || 'No Subject'}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        });

        console.log("Message sent: %s", info.messageId);
        return res.status(200).json({ success: true, message: 'Email sent successfully!' });

    } catch (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ success: false, message: 'Failed to send the email. Try again later.' });
    }
});

// Boot the Server
app.listen(PORT, () => {
    console.log(`🚀 Node.js Backend is running on http://localhost:${PORT}`);
});
