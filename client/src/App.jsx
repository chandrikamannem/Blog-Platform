import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📝 Blog Platform</h1>

      <div style={styles.card}>
        <h2>Register</h2>
        <Register />
      </div>

      <div style={styles.card}>
        <h2>Login</h2>
        <Login />
      </div>

      <div style={styles.card}>
        <h2>Create Blog</h2>
        <CreatePost />
      </div>

      <div style={styles.card}>
        <h2>All Blogs</h2>
        <Home />
      </div>

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f4f7fb",
    padding: "30px",
    fontFamily: "Arial"
  },

  title: {
    textAlign: "center",
    color: "#2563eb",
    marginBottom: "30px"
  },

  card: {
    background: "white",
    maxWidth: "600px",
    margin: "20px auto",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  }
};

export default App;