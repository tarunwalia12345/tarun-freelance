import {timingSafeEqual} from "node:crypto";
import express from "express";
import {rateLimit} from "express-rate-limit";
import mongoose from "mongoose";

const {
  MONGODB_URI, INQUIRY_API_TOKEN, PORT = 4000,
  RESEND_API_KEY, INQUIRY_FROM_EMAIL, INQUIRY_TO_EMAIL,
} = process.env;
if (!MONGODB_URI || !INQUIRY_API_TOKEN || INQUIRY_API_TOKEN.length < 32) {
  throw new Error("Set MONGODB_URI and an INQUIRY_API_TOKEN of at least 32 characters.");
}

const emailConfigured = Boolean(RESEND_API_KEY && INQUIRY_FROM_EMAIL && INQUIRY_TO_EMAIL);
if (!emailConfigured && (RESEND_API_KEY || INQUIRY_FROM_EMAIL || INQUIRY_TO_EMAIL)) {
  throw new Error("Set all three email notification variables together.");
}

async function notifyOwner(inquiry) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-enquiry/${inquiry.id}`,
      },
      body: JSON.stringify({
        from: INQUIRY_FROM_EMAIL,
        to: [INQUIRY_TO_EMAIL],
        reply_to: inquiry.email,
        subject: "New portfolio enquiry",
        text: [
          `Name: ${inquiry.name}`,
          `Email: ${inquiry.email}`,
          `Business: ${inquiry.business || "Not supplied"}`,
          `Budget: ${inquiry.budget || "Not supplied"}`,
          "",
          inquiry.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) {
      console.error("Enquiry saved, but Resend rejected the notification", {id: inquiry.id, status: response.status});
    }
  } catch {
    console.error("Enquiry saved, but email delivery could not be confirmed", {id: inquiry.id});
  }
}

const Inquiry = mongoose.model("Inquiry", new mongoose.Schema({
  name: {type:String, required:true, maxlength:100},
  email: {type:String, required:true, maxlength:254},
  business: {type:String, maxlength:150},
  budget: {type:String, maxlength:40},
  message: {type:String, required:true, minlength:10, maxlength:3000},
}, {timestamps:true}));

const app = express();
app.disable("x-powered-by");
const expected = Buffer.from(`Bearer ${INQUIRY_API_TOKEN}`);
const budgets = new Set(["","Under $500","$500–$1,499","$1,500–$2,999","$3,000+","Still deciding"]);
const cap = rateLimit({
  windowMs:60_000, limit:30, keyGenerator:()=>"portfolio",
  handler:(_request, response)=>response.status(429).json({message:"Too many enquiries. Please wait a minute and retry."}),
});

app.get("/health", (_request, response) => response.sendStatus(mongoose.connection.readyState === 1 ? 200 : 503));

app.post("/inquiries", (request, response, next) => {
  const actual = Buffer.from(request.get("authorization") || "");
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return response.sendStatus(401);
  }
  next();
}, cap, express.json({limit:"16kb"}), async (request, response) => {
  const field = key => typeof request.body?.[key] === "string" ? request.body[key].trim() : "";
  const inquiry = {name:field("name"), email:field("email"), business:field("business"), budget:field("budget"), message:field("message")};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) || !budgets.has(inquiry.budget)) {
    return response.status(400).json({message:"Enter a valid email and budget."});
  }
  try {
    const saved = await Inquiry.create(inquiry);
    if (emailConfigured) await notifyOwner(saved);
    return response.status(201).json({ok:true});
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return response.status(400).json({message:"Check the required fields and message length."});
    }
    return response.status(503).json({message:"Unable to save your enquiry. Please try again."});
  }
});

app.use((error, _request, response, _next) => {
  const sizeError = error.type === "entity.too.large";
  response.status(sizeError ? 413 : 400).json({message:sizeError ? "The enquiry is too large." : "The enquiry could not be read."});
});

await mongoose.connect(MONGODB_URI, {serverSelectionTimeoutMS:5_000});
app.listen(PORT, () => console.log(`Enquiry API listening on port ${PORT}`));
