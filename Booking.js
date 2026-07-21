// =====================================
// BOOKING FORM
// =====================================


const bookingForm = document.getElementById("bookingForm");

const confirmation = document.getElementById("confirmation");



bookingForm.addEventListener("submit", function(event) {


    // STOP PAGE REFRESH

    event.preventDefault();



    // GET FORM VALUES

    const customer = document.getElementById("customer").value;

    const people = document.getElementById("people").value;

    const date = document.getElementById("date").value;

    const time = document.getElementById("time").value;



    // CHECK EMPTY VALUES

    if (

        customer === "" ||

        people === "" ||

        date === "" ||

        time === ""

    ) {


        confirmation.innerHTML =

            "Please fill all the fields.";


        confirmation.style.color = "red";


        return;

    }



    // CREATE BOOKING OBJECT

    const booking = {


        customer: customer,

        people: people,

        date: date,

        time: time

    };



    // SAVE BOOKING IN LOCAL STORAGE

    localStorage.setItem(

        "restaurantBooking",

        JSON.stringify(booking)

    );



    // DISPLAY SUCCESS MESSAGE

    confirmation.innerHTML =

        "✅ Booking Confirmed!<br><br>" +

        "Name: " + customer + "<br>" +

        "People: " + people + "<br>" +

        "Date: " + date + "<br>" +

        "Time: " + time;



    confirmation.style.color = "green";



    // CLEAR FORM

    bookingForm.reset();


});