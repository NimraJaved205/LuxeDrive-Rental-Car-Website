import mongoose from "mongoose";

const CarSchema = new mongoose.Schema({
  title: String,
  brand: String,
  model: String,
  year: Number,
  category: String,
  type: String,
  condition: String,
  fuelType: String,
  transmission: String,
  mileage: Number,
  price: Number,
  rating: Number,
  imageUrl: String,
  description: String,
  // --- YE FIELD ADD KAREIN ---
  status: {
    type: String,
    enum: ["Available", "Not Available"],
    default: "Available"
  },
  // ---------------------------
  specs: {
    power: String,
    engine: String,
    seats: Number
  },
  features: [String]
}, { timestamps: true });

export default mongoose.models.Car || mongoose.model("Car", CarSchema);