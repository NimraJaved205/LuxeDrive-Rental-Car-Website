import Stripe from "stripe";
import Booking from "../../../models/Booking";
import connectToDatabase from "../../../lib/mongodb";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const { sessionId } = await req.json();

    // 1. Stripe se session ki detail mangwao
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    // 2. Check karo payment "paid" hai ya nahi
    if (session.payment_status === "paid") {
      await connectToDatabase();

      // Metadata se wo data nikalo jo humne Checkout ke waqt bhejenge (Next step mein set karenge)
      const { userEmail, carId, carName, pickupDate, returnDate, totalPrice } = session.metadata;

      // 3. Check karo double entry na ho (Session ID unique honi chahiye)
      const existing = await Booking.findOne({ stripeSessionId: session.id });
      if (existing) {
        return NextResponse.json({ success: true, message: "Already saved" });
      }

      // 4. MongoDB mein booking save karo
      const newBooking = await Booking.create({
        userEmail,
        carId,
        carName,
        pickupDate,
        returnDate,
        totalPrice: Number(totalPrice),
        stripeSessionId: session.id,
        status: "Confirmed"
      });

      return NextResponse.json({ success: true, booking: newBooking });
    }
    
    return NextResponse.json({ success: false, message: "Payment not verified" });
  } catch (err) {
    console.error("Confirm API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}