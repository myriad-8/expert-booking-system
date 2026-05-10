const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {

  try {

    const booking = await Booking.create(req.body);

    const io = req.app.get("io");

    io.emit("slotBooked", {
      expertId: booking.expertId,
      date: booking.date,
      slot: booking.slot,
    });

    res.status(201).json({
      message: "Booking Successful",
      booking,
    });

  } catch (error) {

    if (error.code === 11000) {

      return res.status(400).json({
        message: "Slot already booked",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getBookings = async (req, res) => {

  try {

    const query = {};

    if (req.query.email) {
      query.email = req.query.email;
    }

    const bookings = await Booking.find(query)
      .populate("expertId");

    res.json(bookings);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateBookingStatus = async (req, res) => {

  try {

    const booking =
      await Booking.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
        }
      );

    res.json(booking);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};