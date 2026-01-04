"use node";

import { v } from "convex/values";
import { internalAction } from "./_generated/server";

export const sendEmail = internalAction({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const yourEmail = "mahmoud.defallah@icloud.com";
    const emailApiKey = process.env.RESEND_API_KEY;

    console.log("=== EMAIL NOTIFICATION DEBUG ===");
    console.log("🔑 API Key exists:", !!emailApiKey);
    console.log("📧 Target email:", yourEmail);
    console.log("👤 From:", args.name);
    console.log("================================");

    if (!emailApiKey) {
      console.error("❌ RESEND_API_KEY not found!");
      console.error("Please add it in Convex Dashboard > Settings > Environment Variables");
      return { success: false, error: "API key missing" };
    }

    try {
      const emailPayload = {
        from: "onboarding@resend.dev",
        to: yourEmail,
        subject: `🔔 رسالة جديدة من ${args.name}`,
        html: `
          <!DOCTYPE html>
          <html dir="rtl" lang="ar">
          <head>
            <meta charset="UTF-8">
            <style>
              body { font-family: Arial, sans-serif; direction: rtl; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #D4AF37 0%, #B8941E 100%); color: #2C2416; padding: 30px; border-radius: 10px; text-align: center; }
              .content { background: #f5f5f5; padding: 20px; border-radius: 10px; margin: 20px 0; }
              .message-box { background: white; padding: 20px; border-right: 4px solid #D4AF37; margin: 20px 0; }
              .footer { text-align: center; color: #666; font-size: 12px; margin-top: 30px; }
              strong { color: #D4AF37; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1 style="margin: 0;">📬 رسالة جديدة من موقعك</h1>
              </div>
              
              <div class="content">
                <p><strong>👤 الاسم:</strong> ${args.name}</p>
                <p><strong>📧 البريد الإلكتروني:</strong> <a href="mailto:${args.email}">${args.email}</a></p>
                <p><strong>📱 رقم الهاتف:</strong> <a href="tel:${args.phone}">${args.phone}</a></p>
              </div>
              
              <div class="message-box">
                <p><strong>💬 الرسالة:</strong></p>
                <p style="white-space: pre-wrap; line-height: 1.6;">${args.message}</p>
              </div>
              
              <div class="footer">
                <p>تم الإرسال من نموذج التواصل في موقعك</p>
                <p>${new Date().toLocaleString('ar-AE', { timeZone: 'Asia/Dubai' })}</p>
              </div>
            </div>
          </body>
          </html>
        `,
      };

      console.log("📤 Sending email request to Resend API...");

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${emailApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailPayload),
      });

      const data = await response.json();

      console.log("📨 Response status:", response.status);
      console.log("📨 Response data:", JSON.stringify(data, null, 2));

      if (response.ok) {
        console.log("✅ EMAIL SENT SUCCESSFULLY!");
        console.log("📬 Email ID:", data.id);
        return { success: true, emailId: data.id };
      } else {
        console.error("❌ EMAIL FAILED!");
        console.error("Error:", data);
        return { success: false, error: data };
      }
    } catch (error) {
      console.error("❌ EXCEPTION:", error);
      return { success: false, error: String(error) };
    }
  },
});
