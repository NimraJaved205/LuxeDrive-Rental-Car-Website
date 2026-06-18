import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb"; // <--- Naam match karein (Jo export default hai)
import Newsletter from "@/models/newsletter";

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    await connectToDatabase(); // <--- Yahan wahi function call karein jo import kiya hai

    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: "Already subscribed!" }, { status: 400 });
    }

    await Newsletter.create({ email });
    return NextResponse.json({ message: "Subscribed successfully!" }, { status: 201 });

  } catch (error) {
    console.error("DETAILED ERROR:", error); // <--- Ye terminal mein error dikhayega
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}