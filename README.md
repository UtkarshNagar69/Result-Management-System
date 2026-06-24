# Result Management System

A responsive **React + Vite** web application for calculating and displaying student results based on marks entered in multiple subjects.  
The system validates marks, computes **total marks**, **percentage**, **grade**, **pass/fail status**, and **remarks** automatically.

## 🚀 Overview

The **Result Management System** is a frontend project built using **React class components**. It allows a user to enter a student’s name and marks for multiple subjects, then instantly generates a result summary.

This project demonstrates:

- **State management using React class components**
- **Form handling**
- **Input validation**
- **Conditional rendering**
- **Result calculation logic**
- **User notifications with React Toastify**

---

## ✨ Features

- Enter student details and subject marks
- Calculate:
  - **Total Marks**
  - **Percentage**
  - **Grade**
  - **Pass / Fail Result**
  - **Remarks**
- Input validation with error notifications
- Clean result card UI
- Built using **React + Vite**
- Uses **React Toastify** for alert messages

---

## 🧠 Subjects Included

The application currently calculates results for the following subjects:

- HTML
- CSS
- JavaScript
- Tailwind CSS
- React
- GitHub

---

## 📌 Result Logic

### Validation Rules
The system validates user input before generating the result:

- Marks must be numeric
- Marks cannot be empty
- Marks must be greater than 0
- Marks must not exceed 100
- If invalid input is entered, a toast error message is shown

### Pass / Fail Rule
- If a student scores **less than 33 in any subject**, the result is marked as **Fail**
- Otherwise, the result is **Pass**

### Grade Logic
| Percentage Range | Grade | Remarks |
|------------------|-------|---------|
| 90% and above    | A+    | Outstanding |
| 80% – 89%        | A     | Excellent |
| 70% – 79%        | B     | Very Good |
| 60% – 69%        | C     | Good |
| 50% – 59%        | D     | Average |
| Below 50%        | P     | Needs Improvement |

If a student fails in any subject:
- **Grade:** F
- **Remarks:** Needs Improvement

---

## 🛠️ Tech Stack

- **React 19**
- **Vite**
- **JavaScript**
- **CSS**
- **React Toastify**

---

## 📂 Project Structure

```bash
Result-Management-System/
│
├── public/
├── src/
│   ├── Components/
│   │   ├── ResultManagement.jsx
│   │   ├── Comp1.jsx
│   │   └── Style.css
│   │
│   └── App.jsx
│
├── package.json
├── package-lock.json
└── README.md

⚙️ Installation & Setup
1) Clone the repository
git clone https://github.com/UtkarshNagar69/Result-Management-System.git
2) Move into the project folder
cd Result-Management-System
3) Install dependencies
npm install
4) Start the development server
npm run dev
5) Open in browser

Vite will provide a local development URL, usually:

http://localhost:5173
📦 Available Scripts

Inside the project directory, you can run:

npm run dev

Starts the Vite development server.

npm run build

Builds the app for production.

npm run preview

Previews the production build locally.

npm run lint

Runs ESLint on the project.

🖥️ How to Use
Open the application
Enter the student name
Enter marks for all six subjects
Click Calculate Result
View:
Student Name
Total Marks
Percentage
Grade
Pass/Fail Status
Remarks
📸 Output Preview

The application displays a result card containing:

Name
Total Marks
Percentage
Grade
Result
Remarks

You can add screenshots here later:

## Screenshots

![Home Page](./screenshots/home.png)
![Result Card](./screenshots/result-card.png)
🔍 Learning Highlights

This project is useful for understanding:

React Class Components
state and setState()
Form data handling in React
Conditional rendering
Basic grading/result logic
Toast notifications for validation feedback
🚧 Possible Improvements

Here are some ideas to make the project stronger:

Add reset form button
Add edit result functionality
Store results in Local Storage
Add student result history
Add search/filter students
Add PDF export / print result
Convert to functional components with hooks
Add backend + database integration
Add multiple students management system
Add responsive mobile UI improvements
📚 Dependencies

Main dependencies used in this project:

react
react-dom
react-toastify
vite
👨‍💻 Author

Utkarsh Nagar

GitHub: UtkarshNagar69
📄 License

This project is open source and available under the MIT License.

⭐ Support

If you found this project useful, consider giving it a star on GitHub.
