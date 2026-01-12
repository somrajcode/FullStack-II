function Dashboard({ name, onLogout }) {
  const loginTime = new Date().toLocaleString();

  return (
    <>
      {/* Top right */}
      <div style={styles.topBar}>
        <span style={styles.userName}>{name}</span>
        <button onClick={onLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {/* Main dashboard */}
      <div style={styles.card}>
        <h1 style={styles.heading}>Welcome, {name}</h1>
        <p style={styles.subtext}>
          You are successfully logged in to your account
        </p>

        <div style={styles.section}>
          <h3>Account Overview</h3>
          <p><strong>Username:</strong> {name}</p>
          <p><strong>Status:</strong> Active</p>
          <p><strong>Last Login:</strong> {loginTime}</p>
        </div>

        <div style={styles.section}>
          <h3>What you can do</h3>
          <ul style={styles.list}>
            <li>Access your dashboard</li>
            <li>View your account details</li>
            <li>Securely log out anytime</li>
          </ul>
        </div>
      </div>
    </>
  );
}

const styles = {
  topBar: {
    position: "absolute",
    top: "20px",
    right: "30px",
    display: "flex",
    gap: "12px",
    alignItems: "center"
  },
  userName: {
    color: "#ccd6f6",
    fontWeight: "600"
  },
  logoutBtn: {
    backgroundColor: "#ff4d4d",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 14px",
    cursor: "pointer"
  },
  card: {
    backgroundColor: "#112240",
    padding: "50px 70px",
    borderRadius: "16px",
    width: "540px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
  },
  heading: {
    fontSize: "40px",
    marginBottom: "8px",
    color: "#e6f1ff"
  },
  subtext: {
    color: "#8892b0",
    marginBottom: "30px"
  },
  section: {
    backgroundColor: "#0a192f",
    padding: "18px",
    borderRadius: "12px",
    marginBottom: "18px",
    color: "#ccd6f6"
  },
  list: {
    paddingLeft: "18px"
  }
};

export default Dashboard;
