var studentName = prompt("Enter your name:");
var course = prompt("Enter your course:");
var confirmed = confirm("Do you want to confirm your registration?");
if (confirmed) {
    document.getElementById("output").innerHTML =
        "<h2>Registration Successful!</h2>" +
        "<p>Welcome, " + studentName + "!</p>" +
        "<p>You have successfully registered for the " + course + " course.</p>";
} else {
    document.getElementById("output").innerHTML =
        "<h2>Registration Cancelled</h2><p>Please try again, " + studentName + ".</p>";
}
