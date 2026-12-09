const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
 
app.use(express.json());

let students = [
  { id : 1, name: "Laila", class: "XI RPL 1", major: "Rekayasa Perangkat Lunak" },
  { id : 2, name: "Syafa", class: "XI RPL 1", major: "Rekayasa Perangkat Lunak" },

];
 
app.get("/", (req, res) => {
  res.json({ message: "Student Management API", status: "running" });
});
app.get("/students", (req, res) => {
  res.json({ success: true, data: students });
});

app.get("/students/:id", (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);
    if (!student) {
        return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, data: student });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); 