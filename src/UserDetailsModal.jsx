import React, { useState, useRef } from "react";

const UserDetailsModal = ({ isOpen, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    dob: ""
  });
  const modalRef = useRef(null);

  React.useEffect(() => {
    if (!isOpen) {
      setForm({ username: "", email: "", phone: "", dob: "" });
    }
  }, [isOpen]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Required fields
    if (!form.username) {
      document.getElementById("username").focus();
      return;
    }
    if (!form.email) {
      document.getElementById("email").focus();
      return;
    }
    if (!form.phone) {
      document.getElementById("phone").focus();
      return;
    }
    if (!form.dob) {
      document.getElementById("dob").focus();
      return;
    }
    // Email validation
    if (!form.email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      document.getElementById("email").focus();
      return;
    }
    // Phone validation
    if (!/^\d{10}$/.test(form.phone)) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      document.getElementById("phone").focus();
      return;
    }
    // Date of birth validation
    const [day, month, year] = form.dob.split("-").map((v) => parseInt(v, 10));
    const dobDate = new Date(year, month - 1, day);
    const now = new Date();
    if (dobDate > now) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      document.getElementById("dob").focus();
      return;
    }
    onSuccess();
  };

  const handleBackdropClick = (e) => {
    if (modalRef.current && e.target === modalRef.current) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal" ref={modalRef} onClick={handleBackdropClick}>
      <div className="modal-content">
        <form onSubmit={handleSubmit} autoComplete="off">
          <h2 style={{ textAlign: "center", fontWeight: 700, marginBottom: 24 }}>Fill Details</h2>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="username" style={{ fontWeight: 600 }}>Username:</label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
              required
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="email" style={{ fontWeight: 600 }}>Email Address:</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
              required
            />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="phone" style={{ fontWeight: 600 }}>Phone Number:</label>
            <input
              id="phone"
              name="phone"
              type="text"
              value={form.phone}
              onChange={handleChange}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
              required
            />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label htmlFor="dob" style={{ fontWeight: 600 }}>Date of Birth:</label>
            <input
              id="dob"
              name="dob"
              type="text"
              placeholder="dd-mm-yyyy"
              value={form.dob}
              onChange={handleChange}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
              required
            />
          </div>
          <button className="submit-button" type="submit" style={{ width: "100%", padding: 10, background: "#007bff", color: "#fff", border: "none", borderRadius: 4, fontWeight: 600 }}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserDetailsModal;
