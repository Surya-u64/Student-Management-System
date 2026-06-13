import { useState } from "react";
import { registerStudent } from "../services/studentService";

const initialForm = {
  studentName: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  course: "",
};

function RegistrationPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const e = {};
    if (!form.studentName.trim()) e.studentName = "Student name is required";

    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address";

    if (!form.dateOfBirth) e.dateOfBirth = "Date of birth is required";

    if (!form.gender) e.gender = "Please select a gender";

    if (!form.course.trim()) e.course = "Course is required";

    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      setLoading(true);
      await registerStudent(form);
      setSuccess(true);
      setForm(initialForm);
      setErrors({});
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setErrors({ api: "Registration failed. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      {/* Left Panel */}
      <div style={styles.leftPanel}>
        <div style={styles.leftContent}>
          <div style={styles.bigIcon}>🎓</div>
          <h1 style={styles.leftTitle}>Student Registration</h1>
          <p style={styles.leftSub}>
            Join our learning community. Fill in your details to get registered
            instantly.
          </p>
          <div style={styles.featureList}>
            {[
              "Instant Registration",
              "Secure Data Storage",
              "Easy Access Anytime",
              "Always Free",
            ].map((f) => (
              <div key={f} style={styles.featureItem}>
                <span style={styles.featureDot}>✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div style={styles.card}>
        <h2 style={styles.formTitle}>Create Profile</h2>
        <p style={styles.formSub}>All fields marked with * are required</p>

        {/* Success Message */}
        {success && (
          <div style={styles.successBox}>
            <span style={styles.successIcon}>🎉</span>
            <div>
              <strong>Registered Successfully!</strong>
              <p style={{ margin: 0, fontSize: "13px", opacity: 0.9 }}>
                Student has been added to the system.
              </p>
            </div>
          </div>
        )}

        {/* API Error */}
        {errors.api && <div style={styles.errorBox}>❌ {errors.api}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {/* Student Name */}
          <div style={styles.field}>
            <label style={styles.label}>👤 Student Name *</label>
            <input
              style={errors.studentName ? styles.inputErr : styles.input}
              type="text"
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
            {errors.studentName && (
              <span style={styles.err}>{errors.studentName}</span>
            )}
          </div>

          {/* Email */}
          <div style={styles.field}>
            <label style={styles.label}>✉️ Email Address *</label>
            <input
              style={errors.email ? styles.inputErr : styles.input}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
            />
            {errors.email && <span style={styles.err}>{errors.email}</span>}
          </div>

          {/* Date of Birth + Gender Row */}
          <div style={styles.row}>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>📅 Date of Birth *</label>
              <input
                style={errors.dateOfBirth ? styles.inputErr : styles.input}
                type="date"
                name="dateOfBirth"
                value={form.dateOfBirth}
                onChange={handleChange}
              />
              {errors.dateOfBirth && (
                <span style={styles.err}>{errors.dateOfBirth}</span>
              )}
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>⚧ Gender *</label>
              <select
                style={errors.gender ? styles.inputErr : styles.input}
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="">-- Select --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <span style={styles.err}>{errors.gender}</span>}
            </div>
          </div>

          {/* Course */}
          <div style={styles.field}>
            <label style={styles.label}>📚 Course *</label>
            <input
              style={errors.course ? styles.inputErr : styles.input}
              type="text"
              name="course"
              value={form.course}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
            />
            {errors.course && <span style={styles.err}>{errors.course}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            style={loading ? styles.btnLoading : styles.btn}
            disabled={loading}
          >
            {loading ? "⏳ Registering..." : "🚀 Register Student"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    gap: "24px",
    alignItems: "stretch",
    minHeight: "560px",
  },
  leftPanel: {
    flex: "0 0 300px",
    background: "linear-gradient(135deg, #667eea 0%, #f64f59 100%)",
    borderRadius: "20px",
    padding: "40px 30px",
    display: "flex",
    alignItems: "center",
    boxShadow: "0 10px 40px rgba(102,126,234,0.35)",
  },
  leftContent: {
    color: "white",
  },
  bigIcon: {
    fontSize: "52px",
    marginBottom: "16px",
  },
  leftTitle: {
    fontSize: "26px",
    fontWeight: "800",
    marginBottom: "12px",
    lineHeight: 1.2,
  },
  leftSub: {
    fontSize: "14px",
    opacity: 0.85,
    lineHeight: 1.6,
    marginBottom: "28px",
  },
  featureList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  featureItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "14px",
    opacity: 0.95,
  },
  featureDot: {
    width: "22px",
    height: "22px",
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    flexShrink: 0,
    textAlign: "center",
    lineHeight: "22px",
  },
  card: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
  },
  formTitle: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: "4px",
  },
  formSub: {
    fontSize: "13px",
    color: "#999",
    marginBottom: "28px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "18px",
  },
  row: {
    display: "flex",
    gap: "16px",
    marginBottom: "18px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#444",
    marginBottom: "6px",
    letterSpacing: "0.3px",
  },
  input: {
    padding: "11px 14px",
    fontSize: "14px",
    border: "2px solid #e8eaf6",
    borderRadius: "10px",
    outline: "none",
    backgroundColor: "#fafbff",
    width: "100%",
  },
  inputErr: {
    padding: "11px 14px",
    fontSize: "14px",
    border: "2px solid #ff6b6b",
    borderRadius: "10px",
    outline: "none",
    backgroundColor: "#fff8f8",
    width: "100%",
  },
  err: {
    color: "#ff6b6b",
    fontSize: "12px",
    marginTop: "5px",
    fontWeight: "500",
  },
  successBox: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    background: "linear-gradient(90deg, #00b894, #00cec9)",
    color: "white",
    padding: "14px 18px",
    borderRadius: "12px",
    marginBottom: "24px",
    boxShadow: "0 4px 15px rgba(0,184,148,0.35)",
  },
  successIcon: {
    fontSize: "28px",
  },
  errorBox: {
    backgroundColor: "#fff0f0",
    color: "#e74c3c",
    border: "1px solid #ffc0c0",
    padding: "12px 16px",
    borderRadius: "10px",
    marginBottom: "20px",
    fontSize: "14px",
  },
  btn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(90deg, #667eea 0%, #f64f59 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "8px",
    boxShadow: "0 4px 15px rgba(102,126,234,0.4)",
    letterSpacing: "0.3px",
  },
  btnLoading: {
    width: "100%",
    padding: "14px",
    backgroundColor: "#bdc3c7",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "15px",
    cursor: "not-allowed",
    marginTop: "8px",
  },
};

export default RegistrationPage;
