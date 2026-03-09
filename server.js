require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ MongoDB Error:", err))

// Test Route
app.get("/", (req, res) => {
  res.send("SpeedFix Backend Running 🚀")
})
// ---------------- BOOKING MODEL ----------------
const bookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  service: String,
  city: String,
  amount: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Booking = mongoose.model("Booking", bookingSchema)


// ---------------- CREATE BOOKING ----------------
app.post("/api/bookings", async (req, res) => {
  try {
    const newBooking = new Booking(req.body)
    await newBooking.save()
    res.status(201).json({ message: "Booking Saved Successfully" })
  } catch (error) {
    res.status(500).json({ error: "Failed to save booking" })
  }
})


// ---------------- GET BOOKINGS ----------------
app.get("/api/bookings", async (req, res) => {
  const bookings = await Booking.find().sort({ createdAt: -1 })
  res.json(bookings)
})
const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
