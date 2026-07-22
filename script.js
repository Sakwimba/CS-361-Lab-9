
// Task 1 - Grab and Change

const heading = document.querySelector("#heading");
const paragraph = document.querySelector("#paragraph");

heading.textContent = "JavaScript DOM Manipulation";
paragraph.style.color = "#c915d6";


// Task 2 - Click Counter

let count = 0;

const countButton = document.querySelector("#countBtn");
const countDisplay = document.querySelector("#count");

countButton.addEventListener("click", () => {

    count++;

    countDisplay.textContent = count;

});


// Task 3 - Toggle Theme

const themeButton = document.querySelector("#themeBtn");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


// Task 4 - Build List From Data

let courses = [
    "CS 361: Web Development",
    "CS 345: Theories of Automata",
    "CS 350: Object Oriented Programming in java",
    "CS 301: Project Management",
    "CS 351: Numerical Analysis"
];

const courseList = document.querySelector("#courseList");
const addCourseButton = document.querySelector("#addCourse");
const newCourseInput = document.querySelector("#newCourse");

function displayCourses(courseArray) {

    courseList.innerHTML = "";

    courseArray.forEach(course => {

        const listItem = document.createElement("li");

        listItem.textContent = course;

        courseList.appendChild(listItem);

    });

}

displayCourses(courses);


// Add a new course entered by the user

addCourseButton.addEventListener("click", () => {

    const newCourse = newCourseInput.value.trim();

    if (newCourse === "") {

        alert("Please enter a course name.");

        return;

    }

    courses.push(newCourse);

    displayCourses(courses);

    newCourseInput.value = "";

    newCourseInput.focus();

});


// Task 5 - Live Search Filter

const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredCourses = courses.filter(course =>

        course.toLowerCase().includes(searchText)

    );

    displayCourses(filteredCourses);

});


// Task 6 - Form Validation

const signupForm = document.querySelector("#signupForm");
const message = document.querySelector("#message");

signupForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.querySelector("#name").value.trim();

    const email = document.querySelector("#email").value.trim();

    if (name === "") {

        message.textContent = "Name cannot be empty.";
        message.className = "error";

        return;

    }

    if (!email.includes("@")) {

        message.textContent = "Please enter a valid email address.";
        message.className = "error";

        return;

    }

    message.textContent = "Registration completed successfully!";
    message.className = "success";

    signupForm.reset();

});