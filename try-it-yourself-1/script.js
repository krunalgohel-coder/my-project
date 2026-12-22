alert("welcome to MCA Department");
function changeHeading() {
    document.getElementById("heading").innerHTML = "Master of Computer Application Department";
}
function showDepartment() {
    var paragraphs = document.getElementsByClassName("dept");
    for (var i = 0; i < paragraphs.length; i++) {
        paragraphs[i].innerHTML = "MCA Department";
        paragraphs[i].style.color = "black";
    }
}
function showSkills() {
    var skills = ["HTML", "CSS", "JavaScript", "Python", "SQL"];
    var paragraphs = document.getElementsByClassName("dept");
    var messages = ["My Skills", "I am learning Web Development", "MCA Student at ISTAR"];
    for (var i = 0; i < paragraphs.length; i++) {
        paragraphs[i].innerHTML = messages[i];
        paragraphs[i].style.color = "blue";
    }
    var list = "";
    for (var j = 0; j < skills.length; j++) {
        list += "<li>" + skills[j] + "</li>";
    }
    document.getElementById("skillList").innerHTML = list;
    document.getElementById("skillCount").innerHTML = "Total Skills Listed: " + skills.length;
}
