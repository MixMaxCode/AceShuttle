import React, { useState } from "react";
import "../ComponentsCSS/Contact.css";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    persons: "",
    pickup: "",
    destination: "",
    date: "",
    time: "",
    luggage: "",
    vehicle: "",
    instructions: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();

    window.Email.send({
      Host: "smtp.gmail.com",
      Username: "canadaarfan@gmail.com",
      Password: "Tech@1122",
      To: "tayyab.uet.lahore@gmail.com",
      From: formData.email,
      Subject: "New Shuttle Booking Request",
      Body: `
        First Name: ${formData.firstName}<br/>
        Last Name: ${formData.lastName}<br/>
        Email: ${formData.email}<br/>
        Phone: ${formData.phone}<br/>
        Number of Persons: ${formData.persons}<br/>
        Pick Up: ${formData.pickup}<br/>
        Destination: ${formData.destination}<br/>
        Date: ${formData.date}<br/>
        Time: ${formData.time}<br/>
        Number of Luggage: ${formData.luggage}<br/>
        Vehicle: ${formData.vehicle}<br/>
        Instructions: ${formData.instructions}
      `,
    }).then((message) =>
      alert(
        message === "OK" ? "Email sent successfully!" : "Failed: " + message
      )
    );
  };

  return (
    <>
      <div
        className="container-fluid my-5 py-5 text-center contact-page"
        data-aos="slide-up"
      >
        <h1 data-aos="zoom-in">Contact Us</h1>
        <p data-aos="zoom-in">Home / ContactUs</p>
      </div>

      <form
        onSubmit={sendEmail}
        className="p-4 booking-form mt-5"
        data-aos="slide-up"
      >
        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          type="email"
          name="email"
          placeholder="E-Mail"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          name="persons"
          placeholder="Numbers of Persons"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          name="pickup"
          placeholder="Pick Up"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          name="destination"
          placeholder="Destination"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          type="date"
          name="date"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          type="time"
          name="time"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <input
          name="luggage"
          placeholder="Number of Luggage"
          onChange={handleChange}
          required
          className="form-control mb-3"
        />
        <select
          name="vehicle"
          value={formData.vehicle}
          onChange={handleChange}
          required
          className="form-control mb-3"
        >
          <option value="">Select Vehicle...</option>
          <option value="Sedan">Any</option>
          <option value="SUV">Van</option>
          <option value="Van">WhealChair Van</option>
        </select>
        <textarea
          name="instructions"
          placeholder="Instructions for the Driver"
          onChange={handleChange}
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-primary w-100">
          Send Inquiry
        </button>
      </form>
    </>
  );
};

export default BookingForm;
