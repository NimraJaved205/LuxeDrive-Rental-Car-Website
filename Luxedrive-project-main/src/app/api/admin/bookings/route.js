import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb"; 
import Booking from "@/models/Booking";
import User from "@/models/User";
import Car from "@/models/Car";
import mongoose from "mongoose"; // <--- Yeh lazmi chahiye
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route"; 

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.email !== "rameenfa67@gmail.com") {
      return NextResponse.json({ error: "Access Denied" }, { status: 403 });
    }
    await connectToDatabase();
    const allBookings = await Booking.find().sort({ createdAt: -1 });
    return NextResponse.json(allBookings);
  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    await connectToDatabase();
    const { bookingId, newStatus } = await req.json();

    const booking = await Booking.findById(bookingId);
    if (!booking) return NextResponse.json({ error: "Booking not found" }, { status: 404 });

    // 1. Sirf booking ka status update karein
    booking.status = newStatus;
    await booking.save();

    // 2. CAR UPDATE LOGIC KO REMOVE KAR DEIN
    // Ab hum car ka status "Not Available" nahi karenge booking par.
    // Car ka status sirf tab change hoga jab Admin manually car edit karke "Maintenance" pe daalega.

    return NextResponse.json({ message: "Booking status updated successfully" });
  } catch (error) {
    console.error("PATCH ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.email !== "rameenfa67@gmail.com") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    await Booking.findByIdAndDelete(id);
    return NextResponse.json({ message: "Booking Deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Delete Failed" }, { status: 500 });
  }
}