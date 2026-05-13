import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import { getServerSession } from "next-auth/next";

export async function GET() {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: inquiries });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}
