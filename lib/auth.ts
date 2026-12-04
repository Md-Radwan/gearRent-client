import { betterAuth } from "better-auth"
import { APIError } from "better-auth/api"
import { nextCookies } from "better-auth/next-js"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"

const client = new MongoClient(process.env.MONGODB_URI as string)
const db = client.db("gearRentdb")

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      role: { type: "string", input: true, defaultValue: "customer" },
      phone: { type: "string", input: true, required: false },
      // input: false => client কখনো এটা পাঠাতে পারবে না
      isBlocked: { type: "boolean", input: false, defaultValue: false },
    },
  },

    databaseHooks: {
        user: {
            create: {
                // sign up: owner ছাড়া সবকিছু customer হয়ে যাবে
                before: async (user) => ({
                    data: { ...user, role: user.role === "owner" ? "owner" : "customer" },
                }),
            },
            update: {
                // profile update দিয়ে role বদলানো যাবে না
                before: async (data) => {
                    if (data.role !== undefined) {
                        throw new APIError("FORBIDDEN", { message: "You cannot change your role" })
                    }
                },
            },
        },
    },

    plugins: [
        // Express server-এর জন্য JWT বানায়, আর /api/auth/jwks-এ public key দেয়
        jwt({
            jwt: {
                expirationTime: "60m",
                definePayload: ({ user }) => ({ email: user.email, role: user.role }),
            },
        }),
        nextCookies(), // সবসময় শেষে থাকবে
    ],
})
