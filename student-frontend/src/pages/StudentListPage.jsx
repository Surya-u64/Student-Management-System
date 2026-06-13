import { useState, useEffect } from "react";
import { getAllStudents } from "../services/studentService";

function StudentListPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await getAllStudents();
      setStudents(res.data);
    } catch {
      setError("Failed to load students. Is the backend running on port 8080?");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";

  const formatDateTime = (d) =>
    d
      ? new Date(d).toLocaleString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "-";

  const genderBadge = (gender) => {
    const map = {
      Male: { bg: "#dbeafe", color: "#1d4ed8", emoji: "👨" },
      Female: { bg: "#fce7f3", color: "#be185d", emoji: "👩" },
      Other: { bg: "#dcfce7", color: "#15803d", emoji: "🧑" },
    };
    const g = map[gender] || map.Other;
    return (
      <span style={{ ...styles.badge, backgroundColor: g.bg, color: g.color }}>
        {g.emoji} {gender}
      </span>
    );
  };

  const total = students.length;
  const males = students.filter((s) => s.gender === "Male").length;
  const females = students.filter((s) => s.gender === "Female").length;

  return (
    <div>
      {/* Stats Row */}
      <div style={styles.statsRow}>
        {[
          {
            label: "Total Students",
            value: total,
            bg: "linear-gradient(135deg,#667eea,#764ba2)",
            icon: "🎓",
          },
          {
            label: "Male Students",
            value: males,
            bg: "linear-gradient(135deg,#74b9ff,#0984e3)",
            icon: "👨",
          },
          {
            label: "Female Students",
            value: females,
            bg: "linear-gradient(135deg,#fd79a8,#e84393)",
            icon: "👩",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{ ...styles.statCard, background: stat.bg }}
          >
            <span style={styles.statIcon}>{stat.icon}</span>
            <div>
              <div style={styles.statValue}>{loading ? "..." : stat.value}</div>
              <div style={styles.statLabel}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div style={styles.card}>
        {/* Card Header */}
        <div style={styles.cardHeader}>
          <div>
            <h2 style={styles.title}>All Students</h2>
            <p style={styles.subtitle}>Sorted by latest registration date</p>
          </div>
          <button
            style={styles.refreshBtn}
            onClick={fetchStudents}
            disabled={loading}
          >
            {loading ? "⏳" : "🔄"} Refresh
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div style={styles.center}>
            <div style={{ fontSize: "36px", marginBottom: "12px" }}>⏳</div>
            <p style={styles.grayText}>Loading students...</p>
          </div>
        )}

        {/* Error */}
        {error && <div style={styles.errorBox}>❌ {error}</div>}

        {/* Empty */}
        {!loading && !error && students.length === 0 && (
          <div style={styles.center}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
            <p style={styles.grayText}>No students yet.</p>
            <p
              style={{ ...styles.grayText, fontSize: "13px", marginTop: "4px" }}
            >
              Go register the first one!
            </p>
          </div>
        )}

        {/* Table */}
        {!loading && !error && students.length > 0 && (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {[
                    "#",
                    "Student Name",
                    "Email",
                    "Date of Birth",
                    "Gender",
                    "Course",
                    "Registered On",
                  ].map((h) => (
                    <th key={h} style={styles.th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr
                    key={s.id}
                    style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}
                  >
                    <td style={styles.tdNum}>{i + 1}</td>
                    <td style={styles.tdName}>{s.studentName}</td>
                    <td style={styles.td}>{s.email}</td>
                    <td style={styles.td}>{formatDate(s.dateOfBirth)}</td>
                    <td style={styles.td}>{genderBadge(s.gender)}</td>
                    <td style={styles.td}>
                      <span style={styles.coursePill}>{s.course}</span>
                    </td>
                    <td style={styles.tdDate}>
                      {formatDateTime(s.registrationDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  statsRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
  },
  statCard: {
    flex: 1,
    borderRadius: "16px",
    padding: "20px 24px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
    color: "white",
  },
  statIcon: {
    fontSize: "36px",
  },
  statValue: {
    fontSize: "32px",
    fontWeight: "800",
    lineHeight: 1,
  },
  statLabel: {
    fontSize: "13px",
    opacity: 0.85,
    marginTop: "4px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "24px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#1a1a2e",
    margin: 0,
  },
  subtitle: {
    fontSize: "13px",
    color: "#999",
    marginTop: "4px",
  },
  refreshBtn: {
    padding: "9px 20px",
    background: "linear-gradient(90deg, #667eea, #f64f59)",
    color: "white",
    border: "none",
    borderRadius: "25px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "700",
    boxShadow: "0 4px 12px rgba(102,126,234,0.35)",
  },
  tableWrapper: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13.5px",
  },
  th: {
    padding: "13px 16px",
    textAlign: "left",
    background: "linear-gradient(90deg, #667eea 0%, #f64f59 100%)",
    color: "white",
    fontWeight: "700",
    whiteSpace: "nowrap",
    fontSize: "12px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  rowEven: { backgroundColor: "#ffffff" },
  rowOdd: { backgroundColor: "#f8f9ff" },
  td: {
    padding: "12px 16px",
    borderBottom: "1px solid #f0f0f0",
    color: "#444",
  },
  tdNum: {
    padding: "12px 16px",
    borderBottom: "1px solid #f0f0f0",
    color: "#999",
    fontWeight: "700",
    fontSize: "12px",
  },
  tdName: {
    padding: "12px 16px",
    borderBottom: "1px solid #f0f0f0",
    color: "#1a1a2e",
    fontWeight: "700",
  },
  tdDate: {
    padding: "12px 16px",
    borderBottom: "1px solid #f0f0f0",
    color: "#999",
    fontSize: "12px",
    whiteSpace: "nowrap",
  },
  badge: {
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  },
  coursePill: {
    backgroundColor: "#f0f4ff",
    color: "#667eea",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
  },
  center: {
    textAlign: "center",
    padding: "50px 0",
  },
  grayText: {
    color: "#aaa",
    fontSize: "15px",
  },
  errorBox: {
    backgroundColor: "#fff0f0",
    color: "#e74c3c",
    border: "1px solid #ffc0c0",
    padding: "14px",
    borderRadius: "12px",
    textAlign: "center",
  },
};

export default StudentListPage;
