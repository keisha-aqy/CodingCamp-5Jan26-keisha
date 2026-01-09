✅ To Do List Web App

A simple and friendly **To Do List Website** built using **HTML, CSS, and JavaScript**.  
This project allows users to manage tasks with due dates, status filtering, and local storage support.

✨ Features
- 👤 User Welcome Modal : User enters their name (saved using LocalStorage)
- 📝 Add, Edit, Delete Tasks
- 📅 Due Date Handling : Automatically sets task status
    1) *Overdue* → due date before today
    2) *Pending* → due date today or later
    3) *Done* → task completed
- 🔍 Search Task
- 🎯 Filter Tasks
    1) All
    2) Overdue
    3) Pending
    4) Done
- 💾 LocalStorage Support : Tasks and username persist after refresh
- 🎨 Friendly UI : Soft green theme & Responsive and easy to read

🧠 Task Status Logic
-----------------------------------------------
| Status   | Condition                        |
|----------|----------------------------------|
| Overdue  | Due date < today & task not done |
| Pending  | Due date ≥ today & task not done |
| Done     | Task marked as completed         |
-----------------------------------------------
## 📂 Project Structure

to-do-list/
│
├── index.html
├── README.md
│
├── css/
│ └── style.css
│
└── js/
└── script.js
