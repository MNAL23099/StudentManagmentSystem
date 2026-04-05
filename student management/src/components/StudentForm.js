// src/components/StudentForm.js
import React, { useState } from "react";
import Button from "./Button";
import { saveStudent } from "../utils/storage";

const StudentForm = ({ onAdd, initialData = {}, isEdit = false }) => {
  const [formData, setFormData] = useState({
    id: initialData.id || Date.now(),
    name: initialData.name || "",
    rollNo: initialData.rollNo || "",
    class: initialData.class || "",
    age: initialData.age || "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.rollNo.trim()) newErrors.rollNo = "Roll Number is required";
    if (!formData.class.trim()) newErrors.class = "Class is required";
    if (!formData.age || formData.age <= 0)
      newErrors.age = "Valid age is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    saveStudent(formData);
    onAdd(formData);
    setFormData({ id: Date.now(), name: "", rollNo: "", class: "", age: "" });
    setErrors({});
    alert(
      isEdit ? "Student updated successfully!" : "Student added successfully!"
    );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input
          type="text"
          className={`form-control ${errors.name ? "is-invalid" : ""}`}
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label">Roll Number</label>
        <input
          type="text"
          className={`form-control ${errors.rollNo ? "is-invalid" : ""}`}
          name="rollNo"
          value={formData.rollNo}
          onChange={handleChange}
        />
        {errors.rollNo && (
          <div className="invalid-feedback">{errors.rollNo}</div>
        )}
      </div>
      <div className="mb-3">
        <label className="form-label">Class</label>
        <input
          type="text"
          className={`form-control ${errors.class ? "is-invalid" : ""}`}
          name="class"
          value={formData.class}
          onChange={handleChange}
        />
        {errors.class && <div className="invalid-feedback">{errors.class}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label">Age</label>
        <input
          type="number"
          className={`form-control ${errors.age ? "is-invalid" : ""}`}
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
        {errors.age && <div className="invalid-feedback">{errors.age}</div>}
      </div>
      <Button text={isEdit ? "Update Student" : "Add Student"} type="submit" />
    </form>
  );
};

export default StudentForm;
