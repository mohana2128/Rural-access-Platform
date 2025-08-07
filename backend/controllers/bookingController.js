const Booking = require('../models/Booking');

exports.createBooking = async (req, res) => {
  const { userId, items } = req.body;
  try {
    const booking = new Booking({ userId, items });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: "Booking failed" });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.id });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Error retrieving bookings" });
  }
};
