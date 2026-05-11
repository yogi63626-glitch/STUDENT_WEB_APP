// Delete confirmation
function confirmDelete() {
    return confirm("Are you sure you want to delete this student?");
}

// Form validation
function validateForm() {
    let name = document.forms["myForm"]["name"].value;
    let age = document.forms["myForm"]["age"].value;
    let course = document.forms["myForm"]["course"].value;

    if (name === "" || age === "" || course === "") {
        alert("All fields must be filled!");
        return false;
    }
    return true;
}

// Search filter
function searchStudent() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("table tr");

    rows.forEach((row, index) => {
        if (index === 0) return;

        let text = row.innerText.toLowerCase();
        row.style.display = text.includes(input) ? "" : "none";
    });
}