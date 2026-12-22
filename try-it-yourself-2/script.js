var collegeName = "ISTAR";
function showDetails() {
    var departmentName = "MCA Department";
    let semesterNumber;
    {
        let semester = 1;
        semesterNumber = semester;
        document.getElementById("output").innerHTML =
            "College Name (Global Variable): " + collegeName + "<br>" +
            "Department Name (Function Variable): " + departmentName + "<br>" +
            "Semester Number (Block Variable): " + semester;
    }
    console.log("College:", collegeName);
    console.log("Department:", departmentName);
    console.log("Semester:", semesterNumber);
}
showDetails();
