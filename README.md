🧑‍💼 Profession Management System

A simple Employee Management web application built using HTML, CSS, and JavaScript (DOM Manipulation). This project allows users to add employees, validate inputs, display them dynamically, and delete employees from the list.

🚀 Features

Add Employee (Name, Profession, Age)

All fields are required

Red error message for empty fields

Green success message on successful addition

Auto-generated unique ID for each employee

Dynamic employee list rendering

Delete employee functionality

Default view showing 0 Employees

🛠 Tech Stack

HTML5

CSS3

JavaScript (ES6)

DOM Manipulation

📋 Functionality Overview

When the Add User button is clicked:

Inputs are validated.

If any field is empty → error message is shown in red.

If all fields are filled:

A new employee object is created.

A unique ID is generated automatically.

The object is pushed into an array.

A success message is displayed in green.

The employee list updates dynamically.

Input fields are cleared.

🔹 Array Structure
[
  { id: 1, name: "Jack", profession: "Developer", age: 20 },
  { id: 2, name: "John", profession: "Admin", age: 28 }
]

🗑 Delete Functionality

Each employee entry includes a Delete User button.
When clicked:

The employee object is removed from the array.

The UI re-renders automatically.

The employee count updates dynamically.

🧠 Concepts Practiced

DOM Selection & Manipulation

Event Handling

Array Methods (push, filter, forEach/map)

Dynamic Rendering

Form Validation

Basic State Management

▶ How to Run

Clone the repository:

git clone <your-repo-link>


Open index.html in your browser.

No additional setup required.

👩‍💻 Author

Radhika I
