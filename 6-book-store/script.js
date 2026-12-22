alert("Welcome to Online Book Store");
function changeHeading() {
    document.getElementById("heading").innerHTML = "MCA Digital Library";
}
function showBooks() {
    var books = ["JavaScript Programming", "Database Management System", "Computer Networks"];
    var paragraphs = document.getElementsByClassName("book");
    for (var i = 0; i < paragraphs.length; i++) {
        paragraphs[i].innerHTML = books[i];
        paragraphs[i].style.color = "black";
    }
}
function showFavourites() {
    var favourites = ["JavaScript Programming", "Python Programming", "SQL Database"];
    var paragraphs = document.getElementsByClassName("book");
    for (var i = 0; i < paragraphs.length; i++) {
        paragraphs[i].innerHTML = "My Favourite Book: " + favourites[i];
        paragraphs[i].style.color = "green";
    }
    var list = "";
    for (var j = 0; j < favourites.length; j++) { list += "<li>" + favourites[j] + "</li>"; }
    document.getElementById("bookList").innerHTML = list;
    document.getElementById("bookCount").innerHTML = "Total Books Listed: " + favourites.length;
}
function searchBook() {
    var text = document.getElementById("search").value;
    document.getElementById("searchResult").innerHTML =
        "Typed Book Name: " + text + "<br>Characters Entered: " + text.length;
}
function showCategory() {
    var category = document.getElementById("category").value;
    document.getElementById("categoryResult").innerHTML = "Selected Category: " + category;
}
function cardOver() { document.getElementById("bookCard").style.backgroundColor = "#ffe08a"; }
function cardOut() { document.getElementById("bookCard").style.backgroundColor = "#ffffff"; }
function focusField(field) { field.style.border = "2px solid blue"; }
function blurField(field) { field.style.border = "1px solid gray"; }
function submitEnquiry() {
    var name = document.getElementById("enquiryName").value;
    var email = document.getElementById("enquiryEmail").value;
    if (name === "" || email === "") {
        document.getElementById("enquiryResult").innerHTML = "Please fill all fields";
    } else {
        document.getElementById("enquiryResult").innerHTML = "Enquiry Submitted Successfully";
    }
    return false;
}
