var marks = [80, 75, 90, 85, 70];
var highest = marks[0];
var lowest = marks[0];
var total = 0;
for (var i = 0; i < marks.length; i++) {
    total = total + marks[i];
    if (marks[i] > highest) { highest = marks[i]; }
    if (marks[i] < lowest) { lowest = marks[i]; }
}
var average = total / marks.length;
var status = average >= 40 ? "Pass" : "Fail";
document.getElementById("output").innerHTML =
    "Marks of 5 Subjects: " + marks.join(", ") + "<br>" +
    "Highest Mark: " + highest + "<br>" +
    "Lowest Mark: " + lowest + "<br>" +
    "Total Marks: " + total + "<br>" +
    "Average Marks: " + average + "<br>" +
    "Result Status: " + status;
