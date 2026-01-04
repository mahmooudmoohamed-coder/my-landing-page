import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { ConvexError } from "convex/values";
import { internal } from "./_generated/api";

export const submitContact = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    // Validate inputs
    if (!args.name.trim()) {
      throw new ConvexError("الرجاء إدخال الاسم");
    }
    if (!args.email.trim()) {
      throw new ConvexError("الرجاء إدخال البريد الإلكتروني");
    }
    if (!args.phone.trim()) {
      throw new ConvexError("الرجاء إدخال رقم الهاتف");
    }
    if (!args.message.trim()) {
      throw new ConvexError("الرجاء إدخال رسالتك");
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(args.email)) {
      throw new ConvexError("الرجاء إدخال بريد إلكتروني صحيح");
    }

    const contactId = await ctx.db.insert("contacts", {
      name: args.name.trim(),
      email: args.email.trim(),
      phone: args.phone.trim(),
      message: args.message.trim(),
      status: "new",
    });

    // Schedule notification sending immediately
    await ctx.scheduler.runAfter(0, internal.notifications.sendEmail, {
      name: args.name.trim(),
      email: args.email.trim(),
      phone: args.phone.trim(),
      message: args.message.trim(),
    });

    return { success: true };
  },
});

export const listContacts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("contacts")
      .withIndex("by_status")
      .order("desc")
      .collect();
  },
});
