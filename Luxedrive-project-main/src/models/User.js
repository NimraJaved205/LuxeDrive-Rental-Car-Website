import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // --- YE FIELD ADD KAREIN ---
  role: { 
    type: String, 
    default: "user" // Har naya user pehle 'user' hi banega
  },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;