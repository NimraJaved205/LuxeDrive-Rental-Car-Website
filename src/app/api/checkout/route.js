import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const data = await req.json();
    
    // 1. DYNAMIC DATA HANDLING: 
    // Agar carName na mile (nayi cars mein), toh fallback name use karein.
    // Amount ko ensure karein ke woh number hi ho.
    const { 
      amount, 
      carName, 
      userEmail, 
      carId, 
      pickupDate, 
      returnDate,
      title // Agar frontend 'title' bhej raha hai toh woh pakrein
    } = data;

    // Checkout ke liye final name: title ya carName mein se jo mil jaye
    const finalProductName = title || carName || "Car Rental Service";
    
    // Price calculation safety
    const unitAmount = Math.round(Number(amount) * 100);

    // 2. ERROR CHECK: Agar price zero ya undefined hai toh Stripe crash na ho
    if (!unitAmount || isNaN(unitAmount)) {
      return NextResponse.json({ error: "Invalid price amount received." }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: { 
              name: finalProductName, // Ab ye hamesha string bhejega
              metadata: { carId: carId } 
            },
            unit_amount: unitAmount,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      // User email agar login hai toh Stripe form mein pehle se bhara hua ayega
      customer_email: userEmail || undefined, 
      
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cars/${carId}`,
      
      metadata: {
        userEmail,
        carId,
        carName: finalProductName,
        pickupDate,
        returnDate,
        totalPrice: amount.toString()
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error Details:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}