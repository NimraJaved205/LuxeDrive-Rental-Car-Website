import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  userEmail: String,
  carId: String,
  carName: String,
  pickupDate: String,
  returnDate: String,
  totalPrice: Number,
  stripeSessionId: { type: String, unique: true },
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

const Booking = mongoose.models.Booking || mongoose.model("Booking", BookingSchema);

export default Booking;