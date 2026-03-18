let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;
    const imageFile = document.getElementById("image").files[0];

    if (!name || !email || !course) {
        alert("All fields are required!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function() {
        const imageData = reader.result || "";

        const student = { name, email, course, image: imageData };

        if (editIndex === -1) {
            students.push(student);
        } else {
            students[editIndex] = student;
            editIndex = -1;
        }

        localStorage.setItem("students", JSON.stringify(students));
        form.reset();
        displayStudents();
    };

    if (imageFile) {
        reader.readAsDataURL(imageFile);
    } else {
        reader.onload();
    }
});

function displayStudents(filtered = students) {
    studentList.innerHTML = "";

    filtered.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.image ? `<img src="${student.image}">` : "No Image"}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

        studentList.appendChild(row);
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

function editStudent(index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("course").value = student.course;

    editIndex = index;
}

searchInput.addEventListener("input", function() {
    const value = this.value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.email.toLowerCase().includes(value) ||
        student.course.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

displayStudents();