const express = require('express');
const router = express.Router();
const studentController = require('../models/Student');
router.post("/add", async (req, res) => {
    try {
        const students=new student(req.body);
        await students.save();
        res.status(201).json({ message: "Student added successfully",student });
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
});
router.get("/get", async (req, res) => {
    try {
        const students = await student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
});
router.put("/update/:id", async (req, res) => {
    try {
        const student = await student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student updated successfully", student });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}); 
router.delete("/delete/:id", async (req, res) => {
    try {
        const student = await student.findByIdAndDelete(req.params.id); 
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
module.exports = router;


router.delete("/delete/:id", async (req, res) => {
    try {
        const student = await student.findByIdAndDelete(req.params.id); 
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
module.exports = router;