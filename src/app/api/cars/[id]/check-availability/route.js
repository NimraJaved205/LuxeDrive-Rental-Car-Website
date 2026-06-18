import connectToDatabase from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    
    // NEXT.JS FIX: params ko await karna zaroori hai
    const resolvedParams = await params;
    const id = resolvedParams.id;

    const { searchParams } = new URL(req.url);
    const pickup = searchParams.get("pickup");
    const returnDate = searchParams.get("return");

    if (!pickup || !returnDate) {
      return NextResponse.json({ error: "Dates are required" }, { status: 400 });
    }

    // Check if any booking overlaps with requested dates
    const existingBooking = await Booking.findOne({
      carId: id,
      status: { $ne: "Cancelled" },
      $and: [
        { pickupDate: { $lt: returnDate } },
        { returnDate: { $gt: pickup } }
      ]
    });

    // Agar booking mil gayi to available: false
    return NextResponse.json({ available: !existingBooking });

  } catch (error) {
    console.error("Availability Check Error:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}