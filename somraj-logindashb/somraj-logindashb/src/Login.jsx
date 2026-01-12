import { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    onLogin(email);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.card}>
      <h2 style={styles.title}>Login</h2>
      <p style={styles.subtitle}>
        Enter your credentials to continue
      </p>

      <div style={styles.field}>
        <label style={styles.label}>Email</label>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
      </div>

      <button type="submit" style={styles.button}>
        Login
      </button>
    </form>
  );
}

const styles = {
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "14px",
    width: "360px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.35)"
  },
  title: {
    textAlign: "center",
    fontSize: "26px",
    fontWeight: "600",
    marginBottom: "6px"
  },
  subtitle: {
    textAlign: "center",
    fontSize: "14px",
    color: "#555",
    marginBottom: "30px"
  },
  field: {
    marginBottom: "18px"
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontSize: "13px",
    color: "#333"
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },
  button: {
    width: "100%",
    marginTop: "10px",
    padding: "12px",
    backgroundColor: "#4f6bed",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px"
  }
};

export default Login;
