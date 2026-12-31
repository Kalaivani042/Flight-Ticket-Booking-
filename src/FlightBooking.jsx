
import React from "react";
import "./FlightBooking.css";

function FlightBooking() {

  const bookTicket = () => {

    let name = window.prompt("Enter passenger name:");

    if (name === null || name.trim() === "") {
      window.alert("Please enter passenger name!");
      return;
    }

    let destination = window.prompt(
      "Enter destination:\n1. Chennai\n2. Bangalore\n3. Mumbai\n4. Delhi"
    );

    if (destination === null || destination.trim() === "") {
      window.alert("Please enter destination!");
      return;
    }

    let tickets = window.prompt("Enter number of tickets:");

    if (
      tickets === null ||
      tickets.trim() === "" ||
      isNaN(tickets) ||
      Number(tickets) <= 0 ||
      !Number.isInteger(Number(tickets))
    ) {
      window.alert("Please enter a valid number of tickets!");
      return;
    }

    let confirmBooking = window.confirm(
      "Confirm your flight booking?\n\nPassenger: " +
      name +
      "\nDestination: " +
      destination +
      "\nTickets: " +
      tickets
    );

    if (confirmBooking) {
      window.alert("Flight ticket booked successfully!");

      document.getElementById("bookingDetails").innerHTML =
        "<h3>Booking Details</h3>" +
        "<p>Passenger Name: " + name + "</p>" +
        "<p>Destination: " + destination + "</p>" +
        "<p>Number of Tickets: " + tickets + "</p>" +
        "<h4>Booking Confirmed!</h4>";
    } else {
      window.alert("Booking cancelled!");
    }
  };

  return (
    <div className="flight-container">
      <h1>Flight Ticket Booking</h1>
      <p>Book your flight ticket easily</p>

      <button onClick={bookTicket}>
        Book Flight Ticket
      </button>

      <div id="bookingDetails"></div>
    </div>
  );
}

export default FlightBooking;
