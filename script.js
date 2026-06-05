
document
.getElementById("bookingForm")
.addEventListener("submit",
async(e)=>{

e.preventDefault();

const data = {
passengerName:
document.getElementById("name").value,

source:
document.getElementById("source").value,

destination:
document.getElementById("destination").value,

fare:
document.getElementById("fare").value
};

const response = await fetch(
"http://localhost:5000/api/tickets/book",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
}
);

const result = await response.json();

alert(
"Ticket Booked\nID: "
+ result.ticketId
);

});