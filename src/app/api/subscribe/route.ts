import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Subscriber from "@/models/Subscriber";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Check if already subscribed
    const existingSubscriber = await Subscriber.findOne({ email });
    if (existingSubscriber) {
      return NextResponse.json({ message: "You are already subscribed!" }, { status: 200 });
    }

    const newSubscriber = await Subscriber.create({ email });

    // Send Notification to Owner
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: "kanhaiyacaterer@gmail.com", // Owner's email
        subject: "🎉 New Newsletter Subscriber!",
        html: `
          <div style="font-family: sans-serif; padding: 20px; border: 1px solid #d4af37; border-radius: 10px;">
            <h2 style="color: #d4af37;">New Royal Subscriber!</h2>
            <p>You have a new subscriber for your newsletter:</p>
            <p><strong>Email:</strong> ${email}</p>
            <p>This lead has been saved to your database.</p>
            <hr />
            <p style="font-size: 12px; color: #666;">Kanhaiya Caterers SEO System</p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailErr) {
      console.error("Email notification failed:", emailErr);
      // Don't fail the whole request if email fails
    }

    return NextResponse.json({ message: "Subscribed successfully!" }, { status: 201 });
  } catch (error: any) {
    console.error("Subscription Error:", error);
    return NextResponse.json({ error: "Failed to subscribe. Please try again." }, { status: 500 });
  }
}
