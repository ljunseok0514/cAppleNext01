import { connectDB } from "@/util/database";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]";

export default async function handler(요청, 응답) {
  if (요청.method == "POST") {
    let body = JSON.parse(요청.body);
    let session = await getServerSession(요청, 응답, authOptions);
    body.author = session.user.email;
    console.log(body);
    const db = (await connectDB).db("forum");
    let result = await db.collection("comment").insertOne(body);
    return 응답.status(200).redirect("/list");
  }
}
