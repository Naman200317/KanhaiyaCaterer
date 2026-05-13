import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectToDatabase();

    // Save to DB
    const newInquiry = await Inquiry.create(body);

    // Send emails
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptionsAdmin = {
      from: process.env.EMAIL_USER,
      to: "wedding.caterer16@gmail.com",
      subject: `New Catering Inquiry from ${body.name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px;">
          <h2 style="color: #800000; border-bottom: 2px solid #d4af37; padding-bottom: 10px;">New Catering Inquiry</h2>
          <p><strong>Name:</strong> ${body.name}</p>
          <p><strong>Phone:</strong> ${body.phone}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Event Type:</strong> ${body.eventType}</p>
          <p><strong>Guest Count:</strong> ${body.guestCount}</p>
          <p><strong>Date:</strong> ${new Date(body.eventDate).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "long" })}</p>
          <p><strong>Location:</strong> ${body.eventLocation}</p>
          <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p><strong>Message / Selected Menu:</strong></p>
          <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; color: #334155; line-height: 1.6;">
            ${(body.message || "N/A").replace(/\n/g, '<br/>')}
          </div>
        </div>
      `,
    };

    const mailOptionsCustomer = {
      from: process.env.EMAIL_USER,
      to: body.email,
      subject: "Thank you for contacting Kanhaiya Caterers",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px;">
          <h2 style="color: #800000;">Thank you, ${body.name}!</h2>
          <p>We have successfully received your inquiry for catering services on <strong>${new Date(body.eventDate).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "long" })}</strong>.</p>
          
          <div style="background-color: #fdfaf0; border-left: 4px solid #d4af37; padding: 15px; margin: 20px 0;">
            <p style="margin: 0; font-weight: bold; color: #d4af37;">Event Details:</p>
            <ul style="margin: 10px 0 0 0; padding-left: 20px;">
              <li><strong>Event Type:</strong> ${body.eventType}</li>
              <li><strong>Guest Count:</strong> ${body.guestCount}</li>
              <li><strong>Location:</strong> ${body.eventLocation}</li>
            </ul>
          </div>

          ${body.message ? `
            <p><strong>Your Requirements / Selected Menu:</strong></p>
            <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; color: #334155; line-height: 1.6; margin-bottom: 20px;">
              ${body.message.replace(/\n/g, '<br/>')}
            </div>
          ` : ''}
          
          <p>Our expert team is reviewing your requirements and will get back to you shortly with a personalized quote.</p>
          <br/>
          <p style="margin-bottom: 5px;">Best Regards,</p>
          <p style="margin-top: 0; color: #800000; font-weight: bold;">Kanhaiya Caterers</p>
          <p style="font-style: italic; color: #64748b;">Taste That Makes Memories!</p>
        </div>
      `,
    };

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail(mailOptionsAdmin);
      await transporter.sendMail(mailOptionsCustomer);
    }

    return NextResponse.json({ success: true, data: newInquiry }, { status: 201 });
  } catch (error) {
    console.error("Error submitting inquiry:", error);
    return NextResponse.json({ success: false, error: "Failed to submit inquiry" }, { status: 500 });
  }
}
