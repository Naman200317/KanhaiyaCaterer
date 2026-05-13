import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import { Inquiry } from "@/models/Inquiry";
import { getServerSession } from "next-auth/next";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    
    // params.id is awaited in Next 15 dynamically but we can just use the prop if it's sync, wait Next 15 requires awaiting params
    const resolvedParams = await params;
    
    const deleted = await Inquiry.findByIdAndDelete(resolvedParams.id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { dealStatus } = body;

    if (!['pending', 'booked', 'not_booked'].includes(dealStatus)) {
      return NextResponse.json({ success: false, error: "Invalid deal status" }, { status: 400 });
    }

    await connectToDatabase();
    const resolvedParams = await params;

    const updated = await Inquiry.findByIdAndUpdate(
      resolvedParams.id,
      { dealStatus },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
  }
}

