import { betterAuth } from "better-auth";
import { z } from "zod";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.BETTER_AUTH_MONGODB_URL as string);
const db = client.db("hireloopdb");

export const auth = betterAuth({
    
 emailAndPassword: { 
    enabled: true, 
  },

  user: {
    additionalFields: {
      role: {
        type: ["seeker","recruiter","admin"],
        input: true,
        defaultValue: "seeker",
        validator: {
          input: z.enum(["seeker", "recruiter", "admin"]),
        },
      },
    },
  },

   

   socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },


  database: mongodbAdapter(db, {
    client,
  }),
});