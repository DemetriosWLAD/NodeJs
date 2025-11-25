// server.js - Backend для Zennova.App Email отправки
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve HTML files

// Email отправка endpoint
app.post('/api/signup', async (req, res) => {
    try {
        const { email, name, plan } = req.body;
        
        // Валидация
        if (!email || !email.includes('@')) {
            return res.status(400).json({ error: 'Invalid email' });
        }

        const planNames = {
            'basic': 'Basic (Free)',
            'standard': 'Standard (€5/month - Early Bird)',
            'premium': 'Premium (€35/month)'
        };

        // Отправка через Resend API
        const response = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer re_2yi3YnMY_Mo7rzKc2SQRtnPpxfksRP7Mu'
            },
            body: JSON.stringify({
                from: 'Zennova.App <onboarding@resend.dev>',
                to: [email],
                subject: '🎉 Welcome to Zennova.App Early Access!',
                html: generateWelcomeEmail(name || 'Friend', plan)
            })
        });

        const data = await response.json();

        if (response.ok) {
            console.log('Email sent successfully:', data);
            res.json({ success: true, message: 'Email sent!' });
        } else {
            console.error('Resend API error:', data);
            res.status(400).json({ error: data.message || 'Failed to send email' });
        }
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ error: 'Server error: ' + error.message });
    }
});

// Email template функция
function generateWelcomeEmail(name, plan) {
    const planNames = {
        'basic': 'Basic (Free)',
        'standard': 'Standard (€5/month - Early Bird)',
        'premium': 'Premium (€35/month)'
    };
    
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #1A2332; }
                .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
                .header { text-align: center; margin-bottom: 40px; }
                .logo { font-size: 3rem; font-weight: 800; color: #00C896; margin-bottom: 16px; }
                .content { background: #f8f9fa; border-radius: 16px; padding: 32px; margin-bottom: 32px; }
                .highlight { background: #f0fdf4; border-left: 4px solid #00C896; padding: 16px; margin: 24px 0; border-radius: 8px; }
                .button { display: inline-block; background: #00C896; color: white; padding: 16px 32px; text-decoration: none; border-radius: 50px; font-weight: 700; margin: 24px 0; }
                .footer { text-align: center; color: #6B7280; font-size: 0.9rem; margin-top: 40px; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <div class="logo">Z.App</div>
                    <h1 style="color: #1A2332; margin-bottom: 8px;">Welcome to Zennova.App! 🎉</h1>
                    <p style="color: #6B7280; font-size: 1.1rem;">Your journey to balance starts here</p>
                </div>
                
                <div class="content">
                    <h2 style="color: #00C896; margin-bottom: 16px;">Hi ${name}! 👋</h2>
                    
                    <p>Thank you for joining our Early Access waitlist! You're now part of an exclusive community of wellness explorers who are ready to transform how they approach health and travel.</p>
                    
                    <div class="highlight">
                        <strong>📋 Your Selected Plan: ${planNames[plan]}</strong><br>
                        ${plan === 'standard' ? '🎁 <strong>Early Bird Special:</strong> €5/month locked forever (50% OFF)' : ''}
                    </div>
                    
                    <h3 style="color: #1A2332; margin-top: 32px;">What happens next?</h3>
                    
                    <ul style="line-height: 2;">
                        <li><strong>Winter 2025:</strong> Beta testing invitations (you're priority!)</li>
                        <li><strong>Spring 2026:</strong> Official launch</li>
                        <li><strong>Meanwhile:</strong> Exclusive updates, wellness tips, and sneak peeks</li>
                    </ul>
                    
                    <h3 style="color: #1A2332; margin-top: 32px;">🎁 Your Early Bird Benefits:</h3>
                    
                    <ul style="line-height: 2;">
                        <li>✓ First access to beta version</li>
                        <li>✓ Lifetime Early Bird pricing (if you choose Standard)</li>
                        <li>✓ Direct feedback channel to founders</li>
                        <li>✓ Exclusive community access</li>
                        <li>✓ Premium features during beta</li>
                    </ul>
                    
                    <div style="text-align: center; margin: 32px 0;">
                        <a href="https://zennova.app" class="button">Explore Zennova.App</a>
                    </div>
                </div>
                
                <div class="footer">
                    <p><strong>Questions?</strong> Reply to this email or reach us at <a href="mailto:hello@zennova.app" style="color: #00C896;">hello@zennova.app</a></p>
                    
                    <p style="margin-top: 24px;">
                        <strong>Zennova.App</strong><br>
                        Your AI wellness concierge<br>
                        © 2025 • <a href="https://zennova.app" style="color: #00C896;">zennova.app</a>
                    </p>
                    
                    <p style="margin-top: 16px; font-size: 0.8rem;">
                        You're receiving this email because you signed up for Zennova.App Early Access.<br>
                        Don't want these emails? <a href="#" style="color: #6B7280;">Unsubscribe</a>
                    </p>
                </div>
            </div>
        </body>
        </html>
    `;
}

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Zennova.App API is running!' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Zennova.App server running on port ${PORT}`);
    console.log(`📧 Email API ready at /api/signup`);
});
