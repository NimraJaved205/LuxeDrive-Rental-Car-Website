import connectToDatabase from "@/lib/mongodb";
import Car from "@/models/Car";
import Booking from "@/models/Booking"; // Booking model import lazmi hai
import { NextResponse } from "next/server";

// --- SINGLE CAR DETAILS (GET) ---
export async function GET(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params; 
    const id = resolvedParams.id;

    const car = await Car.findOne({ 
      $or: [{ _id: id }, { id: id }]
    });

    if (!car) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    return NextResponse.json(car);
  } catch (error) {
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}

// --- DELETE CAR WITH SAFETY (DELETE) ---
export async function DELETE(req, { params }) {
  try {
    await connectToDatabase();
    const resolvedParams = await params; 
    const id = resolvedParams.id;

    // 1. Check karein ke kya koi PAID booking hai
    // Humne MongoDB se check kiya ke carId match kare aur status "Paid" ho
    const hasPaidBooking = await Booking.findOne({ carId: id, status: "Paid" });

    if (hasPaidBooking) {
      return NextResponse.json({ 
        error: "Cannot delete! This car has a PAID booking. Please mark it as 'Not Available' instead." 
      }, { status: 400 });
    }

    // 2. Agar Paid booking nahi hai, toh pehle us car ki tamam (Unpaid/Pending) bookings delete karein
    await Booking.deleteMany({ carId: id });

    // 3. Phir database se car ko delete karein
    const deletedCar = await Car.findByIdAndDelete(id);

    if (!deletedCar) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Car and its pending records deleted successfully." });

  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: "Server Error during deletion" }, { status: 500 });
  }
}