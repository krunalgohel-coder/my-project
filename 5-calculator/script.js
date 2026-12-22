function calculate(operator) {
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var answer;
    if (isNaN(num1) || isNaN(num2)) {
        answer = "Please enter both numbers";
    } else if (operator === "+") { answer = num1 + num2; }
    else if (operator === "-") { answer = num1 - num2; }
    else if (operator === "*") { answer = num1 * num2; }
    else if (operator === "/") { answer = num2 === 0 ? "Cannot divide by zero" : num1 / num2; }
    else if (operator === "%") { answer = num2 === 0 ? "Cannot divide by zero" : num1 % num2; }
    document.getElementById("answer").value = answer;
}
