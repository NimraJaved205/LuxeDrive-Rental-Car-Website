import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import connectToDatabase from "@/lib/mongodb"; 
import User from "@/models/User"; 
import bcrypt from "bcryptjs";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        await connectToDatabase();

        const user = await User.findOne({ email: credentials.email });
        if (!user) {
          throw new Error("No user found with this email");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) {
          throw new Error("Invalid password");
        }

        // --- UPDATE: Yahan role lazmi return karein ---
        return { 
          id: user._id, 
          name: user.name, 
          email: user.email, 
          role: user.role || "user" // DB se role uthaya
        };
      }
    }),
  ],
  
  // --- ADDED CALLBACKS ---
  callbacks: {
    async jwt({ token, user }) {
      // Jab pehli dafa login hoga, user data token mein save ho jayega
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      // Token se role nikal kar session mein dala taake frontend par mil sakay
      if (session.user) {
        session.user.role = token.role;
      }
      return session;
    },
  },
  // -----------------------

  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };