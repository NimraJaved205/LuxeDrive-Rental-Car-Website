// Path: src/app/api/admin/cars/status/route.js
import connectToDatabase from "@/lib/mongodb";
import Car from "@/models/Car";
import { NextResponse } from "next/server";

export async function PATCH(req) {
  try {
    await connectToDatabase();
    const { carId, status } = await req.json();

    console.log("API Hit: Updating Car", carId, "to", status);

    const updatedCar = await Car.findByIdAndUpdate(
      carId,
      { status: status },
      { new: true }
    );

    if (!updatedCar) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Success", status: updatedCar.status });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}