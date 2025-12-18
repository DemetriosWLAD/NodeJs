import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

// Zod validation schemas for input validation
const signupSchema = z.object({
  email: z.string().email("Invalid email format"),
  name: z.string().max(100).optional(),
  plan: z.enum(['none', 'basic', 'standard', 'premium']).optional().default('none'),
});

const storySchema = z.object({
  email: z.string().email("Invalid email format"),
  name: z.string().max(100).optional(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000, "Message too long"),
});

// Security: Sanitize user input to prevent injection attacks
function sanitizeForEmail(input: string): string {
  if (!input) return '';
  // Remove newlines/carriage returns to prevent header injection
  // Escape HTML entities to prevent HTML injection
  return input
    .replace(/[\r\n]/g, ' ')  // Remove line breaks (header injection prevention)
    .replace(/</g, '&lt;')     // Escape HTML
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .trim();
}

function sanitizeForSubject(input: string): string {
  if (!input) return '';
  // For email subjects: remove all control characters and limit length
  return input
    .replace(/[\r\n\t]/g, ' ')  // Remove line breaks and tabs
    .replace(/[^\x20-\x7E\u00A0-\uFFFF]/g, '') // Keep only printable chars
    .substring(0, 100)
    .trim();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Email signup endpoint
  app.post('/api/signup', async (req, res) => {
    try {
      // Zod validation
      const parseResult = signupSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: parseResult.error.errors[0]?.message || 'Invalid input' 
        });
      }
      
      const { email, name, plan } = parseResult.data;

      // Sanitize user input to prevent injection
      const safeName = sanitizeForEmail(name || '') || 'Friend';
      const safeNameForSubject = sanitizeForSubject(name || '') || 'Friend';

      const planNames: Record<string, string> = {
        'none': 'Waitlist Only',
        'basic': 'Basic (Free)',
        'standard': 'Standard (€5/month for first year)',
        'premium': 'Premium (€17.50/month for first 6 months - 50% off)'
      };

      // Send email via Resend SDK
      const { data, error } = await resend.emails.send({
        from: 'ZenNova <hello@zennova.app>',
        to: [email],
        subject: `Welcome to ZenNova, ${safeNameForSubject}! 🌟`,
        html: generateWelcomeEmail(safeName, plan, planNames)
      });

      if (error) {
        console.error('Resend API error:', error);
        return res.status(400).json({ error: error.message || 'Failed to send email' });
      }

      console.log(`✅ Email sent to ${email} - ID: ${data?.id}`);
      res.json({ success: true, message: 'Email sent!', emailId: data?.id });
    } catch (error: any) {
      console.error('Server error:', error);
      res.status(500).json({ error: 'Server error: ' + error.message });
    }
  });

  // Story submission endpoint - sends email to hello@zennova.app
  app.post('/api/story', async (req, res) => {
    try {
      // Zod validation
      const parseResult = storySchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: parseResult.error.errors[0]?.message || 'Invalid input' 
        });
      }
      
      const { email, name, message } = parseResult.data;

      // Sanitize user input to prevent injection attacks
      const safeName = sanitizeForEmail(name || '') || 'Anonymous';
      const safeMessage = sanitizeForEmail(message);
      const safeSubjectPreview = sanitizeForSubject(message.substring(0, 50));

      // Send story to hello@zennova.app
      const { data, error } = await resend.emails.send({
        from: 'ZenNova Stories <hello@zennova.app>',
        to: ['hello@zennova.app'],
        replyTo: email,
        subject: `New Story from ${sanitizeForSubject(name || '') || 'Anonymous'}: ${safeSubjectPreview}...`,
        html: `
          <h2>New Wellness Story Submission</h2>
          <p><strong>From:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${sanitizeForEmail(email)}</p>
          <hr>
          <h3>Their Story:</h3>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        `
      });

      if (error) {
        console.error('Resend API error:', error);
        return res.status(400).json({ error: error.message || 'Failed to send story' });
      }

      console.log(`✅ Story received from ${email} - ID: ${data?.id}`);
      res.json({ success: true, message: 'Story sent successfully!' });
    } catch (error: any) {
      console.error('Server error:', error);
      res.status(500).json({ error: 'Server error: ' + error.message });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Zennova.App API is running!' });
  });

  const httpServer = createServer(app);

  return httpServer;
}

// Email template function
function generateWelcomeEmail(name: string, plan: string, planNames: Record<string, string>) {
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
                    <strong>📋 Your Selected Plan: ${planNames[plan] || 'Waitlist Only'}</strong><br>
                    ${plan === 'standard' ? '🎁 <strong>Early Bird Special:</strong> €5/month locked for your first year!' : ''}
                    ${plan === 'premium' ? '🎁 <strong>Ambassador Special:</strong> 50% off Premium (€17.50/month) for your first 6 months!' : ''}
                    ${plan === 'none' ? '✓ You\'re on the waitlist with no commitment. You can always upgrade later!' : ''}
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
                    ${plan === 'standard' ? '<li>✓ €5/month Early Bird pricing for first year</li>' : ''}
                    ${plan === 'premium' ? '<li>✓ 50% off Premium (€17.50/month) for first 6 months</li>' : ''}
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
