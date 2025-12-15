const express = require('express');
const { Resend } = require('resend');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// CORS configuration - FIX FOR LOCAL DEVELOPMENT
app.use(cors({
    origin: '*', // Allow all origins during development
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Accept'],
    credentials: true
}));

// Middleware
app.use(express.json());
app.use(express.static('.')); // Serve static files

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'ZenNova API is running' });
});

// Signup endpoint
app.post('/api/signup', async (req, res) => {
    try {
        const { email, name, plan } = req.body;

        // Validate input
        if (!email || !name) {
            return res.status(400).json({ 
                success: false, 
                error: 'Email and name are required' 
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                success: false, 
                error: 'Invalid email format' 
            });
        }

        // Plan details
        const planNames = {
            'free': 'Basic',
            'basic': 'Basic',
            'standard': 'Standard',
            'premium': 'Premium'
        };

        const planPrices = {
            'free': 'Free forever',
            'basic': 'Free forever',
            'standard': '€5/month (Early Bird - 50% OFF)',
            'premium': '€35/month'
        };

        const selectedPlan = planNames[plan] || 'Standard';
        const selectedPrice = planPrices[plan] || '€5/month';

        // Send welcome email via Resend
        const { data, error } = await resend.emails.send({
            from: 'ZenNova <onboarding@zennova.app>',
            to: [email],
            subject: `Welcome to ZenNova, ${name}! 🌟`,
            html: `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #1A2332;
            margin: 0;
            padding: 0;
            background-color: #FAF8F5;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #00C896 0%, #4ECDC4 100%);
            padding: 40px 30px;
            text-align: center;
        }
        .logo {
            font-size: 36px;
            font-weight: 800;
            color: white;
            margin-bottom: 10px;
        }
        .tagline {
            color: white;
            font-size: 16px;
            opacity: 0.95;
        }
        .content {
            padding: 40px 30px;
        }
        h1 {
            color: #1A2332;
            font-size: 28px;
            margin-bottom: 20px;
        }
        .plan-info {
            background: #F0FDF4;
            border: 2px solid #00C896;
            border-radius: 12px;
            padding: 20px;
            margin: 30px 0;
        }
        .plan-info h3 {
            color: #00C896;
            margin: 0 0 10px 0;
            font-size: 20px;
        }
        .plan-info p {
            margin: 5px 0;
            color: #6B7280;
        }
        .benefits {
            margin: 30px 0;
        }
        .benefit {
            display: flex;
            align-items: flex-start;
            margin-bottom: 16px;
        }
        .benefit-icon {
            font-size: 24px;
            margin-right: 12px;
            flex-shrink: 0;
        }
        .benefit-text {
            flex: 1;
        }
        .benefit-text strong {
            color: #1A2332;
        }
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #00C896 0%, #4ECDC4 100%);
            color: white;
            padding: 16px 40px;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 700;
            font-size: 16px;
            margin: 20px 0;
        }
        .footer {
            background: #F9FAFB;
            padding: 30px;
            text-align: center;
            color: #6B7280;
            font-size: 14px;
        }
        .footer a {
            color: #00C896;
            text-decoration: none;
        }
        .divider {
            height: 1px;
            background: #E5E7EB;
            margin: 30px 0;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">ZenNova</div>
            <div class="tagline">Don't track life — navigate it.</div>
        </div>
        
        <div class="content">
            <h1>Welcome aboard, ${name}! 🎉</h1>
            
            <p>Thank you for joining the ZenNova waitlist! You're now part of an exclusive community of <strong>1,247 wellness warriors</strong> who are ready to revolutionize their wellness journey.</p>
            
            <div class="plan-info">
                <h3>Your Selected Plan: ${selectedPlan}</h3>
                <p><strong>Price:</strong> ${selectedPrice}</p>
                <p style="margin-top: 12px;">✓ Early bird pricing locked forever<br>✓ No credit card required now<br>✓ Cancel anytime</p>
            </div>
            
            <p><strong>What happens next?</strong></p>
            
            <div class="benefits">
                <div class="benefit">
                    <div class="benefit-icon">📅</div>
                    <div class="benefit-text">
                        <strong>Q1 2026: Beta Access</strong><br>
                        <span style="color: #6B7280; font-size: 14px;">We'll send you exclusive early access when we launch beta testing</span>
                    </div>
                </div>
                
                <div class="benefit">
                    <div class="benefit-icon">🎁</div>
                    <div class="benefit-text">
                        <strong>Early Bird Benefits</strong><br>
                        <span style="color: #6B7280; font-size: 14px;">Your pricing is locked in — even if we raise prices later</span>
                    </div>
                </div>
                
                <div class="benefit">
                    <div class="benefit-icon">💚</div>
                    <div class="benefit-text">
                        <strong>Updates & Insider Info</strong><br>
                        <span style="color: #6B7280; font-size: 14px;">Get behind-the-scenes updates about product development</span>
                    </div>
                </div>
                
                <div class="benefit">
                    <div class="benefit-icon">🏆</div>
                    <div class="benefit-text">
                        <strong>Ambassador Program</strong><br>
                        <span style="color: #6B7280; font-size: 14px;">First access to our ambassador program with exclusive perks</span>
                    </div>
                </div>
            </div>
            
            <div class="divider"></div>
            
            <p><strong>In the meantime:</strong></p>
            <p style="color: #6B7280;">Explore our interactive demo to see how ZenNova will transform your wellness journey. Experience all three plan levels and discover which one fits your goals.</p>
            
            <center>
                <a href="https://zennova.app/#demo" class="cta-button">Try Interactive Demo</a>
            </center>
            
            <div class="divider"></div>
            
            <p style="color: #6B7280; font-size: 14px;">
                <strong>Have questions?</strong> Reply to this email — we read every message!<br>
                Want to share feedback? We'd love to hear from you.
            </p>
        </div>
        
        <div class="footer">
            <p><strong>ZenNova</strong> — We create new life standard: wellness navigation</p>
            <p style="margin-top: 12px;">
                <a href="https://zennova.app">Website</a> • 
                <a href="https://zennova.app/#pricing">Pricing</a> • 
                <a href="mailto:hello@zennova.app">Contact</a>
            </p>
            <p style="margin-top: 20px; font-size: 12px; color: #9CA3AF;">
                Made with 💚 in Vienna<br>
                © 2025 ZenNova.App • All rights reserved
            </p>
        </div>
    </div>
</body>
</html>
            `,
        });

        if (error) {
            console.error('Resend error:', error);
            return res.status(500).json({ 
                success: false, 
                error: 'Failed to send email. Please try again.' 
            });
        }

        // Log successful signup
        console.log(`✅ New signup: ${name} <${email}> - Plan: ${selectedPlan}`);
        console.log(`📧 Email sent with ID: ${data.id}`);

        res.json({ 
            success: true, 
            message: 'Welcome email sent successfully!',
            data: {
                name,
                email,
                plan: selectedPlan,
                emailId: data.id
            }
        });

    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Internal server error. Please try again.' 
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 ZenNova server running on port ${PORT}`);
    console.log(`📧 Resend API: ${process.env.RESEND_API_KEY ? 'Configured ✓' : 'NOT configured ✗'}`);
    console.log(`🌐 Visit: http://localhost:${PORT}`);
});
