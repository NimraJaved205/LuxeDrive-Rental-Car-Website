import connectToDatabase from "@/lib/mongodb";
import Car from "@/models/Car";
import Booking from "@/models/Booking";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const isAdmin = searchParams.get("admin") === "true";

    // --- FIX 1: Sari cars fetch karein taake koi hide na ho ---
    // Hum query ko khali { } rakhenge taake front-end par "Not Available" wali car bhi jaye 
    // aur hum wahan usay disable dikha saken.
    let query = {}; 

    const cars = await Car.find(query).sort({ createdAt: -1 });

    // 2. Har car ke saath uski active bookings fetch karein
    const carsWithBookings = await Promise.all(
      cars.map(async (car) => {
        const bookings = await Booking.find({
          // --- FIX 2: carId ko String ki bajaye direct object id se match karein ---
          carId: car._id, 
          status: { $ne: "Cancelled" }, 
        }).select("pickupDate returnDate");

        return {
          ...car.toObject(),
          existingBookings: bookings || [], // Ensure it's an array
        };
      })
    );

    return NextResponse.json(carsWithBookings);
  } catch (error) {
    console.error("Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}

// 2. Nayi car save karne ke liye
export async function POST(req) {
  try {
    await connectToDatabase();
    const data = await req.json();
    
    const newCar = await Car.create({
      ...data,
      status: "Available" 
    });
    
    return NextResponse.json(newCar, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add car" }, { status: 500 });
  }
}

// 3. Car delete karne ke liye
export async function DELETE(req) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    await Car.findByIdAndDelete(id);
    return NextResponse.json({ message: "Car removed successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete car" }, { status: 500 });
  }
}