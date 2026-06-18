import connectToDatabase from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { NextResponse } from "next/server";

// 1. GET: User ki tamam bookings fetch karne ke liye
export async function GET(req) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    // DB se user ki email ke mutabiq bookings nikalna
    const bookings = await Booking.find({ userEmail: email }).sort({ createdAt: -1 });
    return NextResponse.json(bookings);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// 2. PATCH: Booking ko permanent DB se delete karne ke liye
export async function PATCH(req) {
  try {
    await connectToDatabase();
    const { bookingId } = await req.json();

    if (!bookingId) {
      return NextResponse.json({ error: "Booking ID required" }, { status: 400 });
    }

    // Status change karne ke bajaye seedha DELETE kar rahe hain
    const deletedBooking = await Booking.findByIdAndDelete(bookingId);

    if (!deletedBooking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: "Booking deleted successfully from Database" 
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}