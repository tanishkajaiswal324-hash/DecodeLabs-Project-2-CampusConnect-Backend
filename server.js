const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const students = new Map();
const contacts = new Map();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const gmailPattern = /^[^\s@]+@gmail\.com$/i;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;

const announcements = [
    {
        id: 1,
        title: "Examination Notice",
        message: "Check the semester examination schedule."
    },
    {
        id: 2,
        title: "Academic Notice",
        message: "Check academic updates regularly."
    },
    {
        id: 3,
        title: "CampusConnect Notice",
        message: "Welcome to the CampusConnect student portal."
    }
];

const resources = [
    {
        id: 1,
        subject: "Database Management System",
        type: "Study Material"
    },
    {
        id: 2,
        subject: "Computer Networks",
        type: "Study Material"
    },
    {
        id: 3,
        subject: "Web Development",
        type: "Study Material"
    }
];

function sendError(res, status, message) {
    return res.status(status).json({
        success: false,
        message
    });
}

function validateStudent(req, res, next) {
    const { name, email, password } = req.body || {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        name.trim().length < 2
    ) {
        return sendError(res, 400, "Please enter valid details.");
    }

    if (!gmailPattern.test(email.trim())) {
        return sendError(res, 400, "Please enter a valid Gmail ID.");
    }

    if (!passwordPattern.test(password)) {
        return sendError(res, 400, "Please enter a strong password.");
    }

    next();
}

function createStudent(name, email) {
    const id = randomUUID();

    return {
        id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        studentId: "CC" + randomUUID().slice(0, 8).toUpperCase(),
        course: "Information Technology",
        attendance: "85%",
        cgpa: "8.5"
    };
}

function getStudent(req, res) {
    const student = students.get(req.params.id);

    if (!student) {
        return sendError(res, 404, "Student not found.");
    }

    return res.status(200).json({
        success: true,
        data: student
    });
}

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CampusConnect Backend is running"
    });
});

app.post("/api/login", validateStudent, (req, res) => {
    const { name, email } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    let student = [...students.values()].find(
        item => item.email === normalizedEmail
    );

    if (!student) {
        student = createStudent(name, email);
        students.set(student.id, student);
    }

    res.status(200).json({
        success: true,
        message: "Login successful.",
        data: student
    });
});

app.get("/api/students", (req, res) => {
    res.status(200).json({
        success: true,
        data: [...students.values()]
    });
});

app.get("/api/students/:id", getStudent);

app.get("/api/student/:id", getStudent);

app.post("/api/students", validateStudent, (req, res) => {
    const { name, email } = req.body;
    const normalizedEmail = email.trim().toLowerCase();

    const existingStudent = [...students.values()].find(
        item => item.email === normalizedEmail
    );

    if (existingStudent) {
        return sendError(res, 409, "Student already exists.");
    }

    const student = createStudent(name, email);

    students.set(student.id, student);

    res.location(`/api/students/${student.id}`);

    res.status(201).json({
        success: true,
        message: "Student created successfully.",
        data: student
    });
});

app.put("/api/students/:id", (req, res) => {
    const student = students.get(req.params.id);

    if (!student) {
        return sendError(res, 404, "Student not found.");
    }

    const { name, email, course, attendance, cgpa } = req.body || {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof course !== "string" ||
        typeof attendance !== "string" ||
        typeof cgpa !== "string" ||
        name.trim().length < 2 ||
        !gmailPattern.test(email.trim()) ||
        !course.trim() ||
        !/^(100|[1-9]?[0-9])%$/.test(attendance) ||
        !/^(10(\.0+)?|[0-9](\.[0-9]+)?)$/.test(cgpa)
    ) {
        return sendError(res, 400, "Please provide valid complete student details.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const duplicate = [...students.values()].find(
        item => item.email === normalizedEmail && item.id !== student.id
    );

    if (duplicate) {
        return sendError(res, 409, "Email already exists.");
    }

    const updatedStudent = {
        id: student.id,
        studentId: student.studentId,
        name: name.trim(),
        email: normalizedEmail,
        course: course.trim(),
        attendance,
        cgpa
    };

    students.set(student.id, updatedStudent);

    res.status(200).json({
        success: true,
        message: "Student updated successfully.",
        data: updatedStudent
    });
});

app.delete("/api/students/:id", (req, res) => {
    const student = students.get(req.params.id);

    if (!student) {
        return sendError(res, 404, "Student not found.");
    }

    students.delete(req.params.id);

    return res.status(204).end();
});

app.get("/api/announcements", (req, res) => {
    res.status(200).json({
        success: true,
        data: announcements
    });
});

app.get("/api/resources", (req, res) => {
    res.status(200).json({
        success: true,
        data: resources
    });
});

app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body || {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof subject !== "string" ||
        typeof message !== "string" ||
        name.trim().length < 2 ||
        !subject.trim() ||
        !message.trim()
    ) {
        return sendError(res, 400, "Please fill all the fields.");
    }

    if (!emailPattern.test(email.trim())) {
        return sendError(res, 400, "Please enter a valid email.");
    }

    const id = randomUUID();

    const contactData = {
        id,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim()
    };

    contacts.set(id, contactData);

    console.log("New Contact Message:");
    console.log(contactData);

    res.status(201).json({
        success: true,
        message: "Message submitted successfully."
    });
});

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Page not found."
    });
});

app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return sendError(res, 400, "Invalid JSON data.");
    }

    console.error(err);

    return sendError(res, 500, "Internal server error.");
});

app.listen(PORT, () => {
    console.log("CampusConnect Backend is running.");
    console.log(`http://localhost:${PORT}`);
});