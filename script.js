
// 1. Calculate BMI
function calculateBMI() {

    // Get values from HTML
    let age = Number(document.getElementById("age").value);
    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);

    // Check empty fields
    if (
        document.getElementById("age").value == "" ||
        document.getElementById("weight").value == "" ||
        document.getElementById("height").value == ""
    ) {
        alert("Please enter age, weight and height");
        return;
    }

    // Validate values
    if (age < 2 || age > 120) {
        alert("Please enter a valid age");
        return;
    }

    if (weight <= 0 || weight > 500) {
        alert("Please enter a valid weight");
        return;
    }

    if (height < 30 || height > 300) {
        alert("Please enter height in cm");
        return;
    }

    // Convert height from cm to metre
    height = height / 100;

    // Calculate BMI
    let bmi = weight / (height * height);

    // Display BMI value
    document.getElementById("bmiValue").innerHTML =
        bmi.toFixed(1);

    // Get result elements
    let category = document.getElementById("bmiCategory");
    let description = document.getElementById("bmiDescription");

    // Check BMI category
    if (age < 20) {

        category.innerHTML = "Age-specific Assessment";

        description.innerHTML =
            "For children and teenagers, BMI must be checked using age-specific growth charts.";

    } else if (bmi < 18.5) {

        category.innerHTML = "Underweight";

        description.innerHTML =
            "Your BMI is below the standard healthy range for adults.";

    } else if (bmi < 25) {

        category.innerHTML = "Normal Weight";

        description.innerHTML =
            "Your BMI is within the standard healthy range for adults.";

    } else if (bmi < 30) {

        category.innerHTML = "Overweight";

        description.innerHTML =
            "Your BMI is above the standard healthy range for adults.";

    } else {

        category.innerHTML = "Obese";

        description.innerHTML =
            "Your BMI is in the obesity range for adults. Consider consulting a healthcare professional.";
    }
}


// 2. Reset calculator
function resetBMI() {

    // Clear input fields
    document.getElementById("age").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("height").value = "";

    // Reset gender
    document.getElementById("male").checked = true;

    // Reset result
    document.getElementById("bmiValue").innerHTML = "--.-";

    document.getElementById("bmiCategory").innerHTML =
        "Awaiting Result";

    document.getElementById("bmiDescription").innerHTML =
        "Enter your details and click Calculate BMI to see your result here.";
}
