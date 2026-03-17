window.onload = function () {
  // Fetch the latest booking record from JSON Server
  fetch("http://127.0.0.1:8000/booking/")
    .then((res) => res.json())
    .then((data) => {
      console.log(data)
      // Get the last booking entry (assuming you want the latest one)
      const lastBooking = data[data.length - 1];
      if (!lastBooking) {
        alert("No booking data found!");
        return;
      }

      // Show image if available
      if (lastBooking.image) {
        document.getElementById("img").src = lastBooking.image;
      }

     //  Fill the booking details using innerHTML (for non-input tags)

document.getElementById("fullname").innerHTML = lastBooking.fullname || "";
document.getElementById("email").innerHTML = lastBooking.email || "";
document.getElementById("phone").innerHTML = lastBooking.phone || "";
document.getElementById("adhar").innerHTML = lastBooking.adhar || "";
document.getElementById("pickupdate").innerHTML = lastBooking.pickupdate || "";
document.getElementById("pickuptime").innerHTML = lastBooking.pickuptime || "";
document.getElementById("returndate").innerHTML = lastBooking.returndate || "";
document.getElementById("returntime").innerHTML = lastBooking.returntime || "";
document.getElementById("pickuplocation").innerHTML = lastBooking.pickuplocation || "";
document.getElementById("returnlocation").innerHTML = lastBooking.returnlocation || "";
document.getElementById("payment").innerHTML = lastBooking.payment || "";
document.getElementById("carname").innerHTML = lastBooking.carname || "";
document.getElementById("price").innerHTML = `₹${lastBooking.price || 0}`;
document.getElementById("days").innerHTML = lastBooking.days || "";
document.getElementById("total").innerHTML = `₹${lastBooking.total || 0}`;
console.log(price)

    })
    .catch((err) => console.error("Error loading booking data:", err));
};
