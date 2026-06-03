import mongoose from "mongoose";
import dotenv from "dotenv";
import { faker } from "@faker-js/faker";
import Lead from "../models/Lead.js";

dotenv.config();

const statuses = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal",
  "Won",
  "Lost",
];

const industries = [
  "IT",
  "Healthcare",
  "Finance",
  "Education",
  "Real Estate",
  "E-Commerce",
];

const countries = [
  "India",
  "USA",
  "Canada",
  "UK",
  "Australia",
];

const sources = [
  "Website",
  "Referral",
  "LinkedIn",
  "Cold Call",
  "Email Campaign",
];

const owners = ["Jay", "Rahul", "Amit", "Neha", "Priya"];

async function seedLeads() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Lead.deleteMany();

    const leads = [];

    for (let i = 0; i < 50; i++) {
      leads.push({
        leadName: faker.person.fullName(),
        companyName: faker.company.name(),
        email: faker.internet.email(),
        phone: faker.phone.number("##########"),
        industry:
          industries[Math.floor(Math.random() * industries.length)],
        country:
          countries[Math.floor(Math.random() * countries.length)],
        leadSource:
          sources[Math.floor(Math.random() * sources.length)],
        status:
          statuses[Math.floor(Math.random() * statuses.length)],
        owner:
          owners[Math.floor(Math.random() * owners.length)],
        expectedRevenue: faker.number.int({
          min: 10000,
          max: 500000,
        }),
        createdAt: faker.date.recent(),
      });
    }

    await Lead.insertMany(leads);

    console.log("50 fake leads inserted successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seedLeads();