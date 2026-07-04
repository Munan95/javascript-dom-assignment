function calculateResult() {

    let bangla = Number(document.getElementById("bangla").value);
    let english = Number(document.getElementById("english").value);
    let math = Number(document.getElementById("math").value);

    if (
        bangla < 0 || bangla > 100 ||
        english < 0 || english > 100 ||
        math < 0 || math > 100
    ) {
        document.getElementById("result").innerHTML =
            "Please enter marks between 0 and 100.";
        return;
    }

    let total = bangla + english + math;
    let average = total / 3;

    let grade;

    if (bangla < 33 || english < 33 || math < 33) {
        grade = "F";
    }
    else if (average >= 80) {
        grade = "A+";
    }
    else if (average >= 70) {
        grade = "A";
    }
    else if (average >= 60) {
        grade = "A-";
    }
    else if (average >= 50) {
        grade = "B";
    }
    else if (average >= 40) {
        grade = "C";
    }
    else if (average >= 33) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    document.getElementById("result").innerHTML =
        `Total: ${total}, Average: ${average.toFixed(0)}, Grade: ${grade}`;
}