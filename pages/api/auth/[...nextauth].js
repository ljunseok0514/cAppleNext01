import { connectDB } from "@/util/database";
import { MongoDBAdapter } from "@next-auth/mongodb-adapter";
import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";

export const authOptions = {
  providers: [
    GithubProvider({
      clientId: "Ov23lidDDB9sKxNTDZep",
      clientSecret: "c368e2c3ac9f13e406557dd340576735687c95f6",
      issuer: "https://github.com/login/oauth",
    }),
  ],
  secret: "nice1234!",
  adapter: MongoDBAdapter(connectDB),
};
export default NextAuth(authOptions);
