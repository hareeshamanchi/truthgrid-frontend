import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Paper,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  CircularProgress,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  EmailOutlined,
  LockOutlined,
  Security,
} from "@mui/icons-material";

import { toast } from "react-toastify";

import styles from "./Login.module.css";

import { login as loginUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email.trim()) {
    toast.error("Email is required");
    return;
  }

  if (!formData.password.trim()) {
    toast.error("Password is required");
    return;
  }

  try {
    setLoading(true);

    const response = await loginUser(formData);

    console.log("Backend Login Response:", response);

    // Accept multiple possible token names
    const token =
      response.token ||
      response.jwt ||
      response.accessToken ||
      response.access_token ||
      response.data?.token ||
      response.data?.jwt;

    // Accept multiple possible user names
    const user =
      response.user ||
      response.data?.user ||
      response;

    if (!token) {
      toast.error("No JWT token returned from backend.");
      console.error(response);
      return;
    }

    login(token, user);

    toast.success("Welcome Back!");

    navigate("/dashboard");
  } catch (error) {
    console.error(error);

    toast.error(
      error.response?.data?.message ||
      "Invalid Email or Password"
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div className={styles.loginPage}>
      {/* LEFT PANEL */}

      <div className={styles.leftPanel}>
        <div className={styles.brandBox}>
          <div className={styles.logoCircle}>
            <Security className={styles.logoIcon} />
          </div>

          <Typography variant="h3" className={styles.brandTitle}>
            TruthGrid
          </Typography>

          <Typography className={styles.brandSubtitle}>
            AI Powered Fake News Detection Platform
          </Typography>

          <div className={styles.featureList}>
            <div>✔ Secure Authentication</div>
            <div>✔ AI Verification</div>
            <div>✔ Real-Time Analytics</div>
            <div>✔ Trusted News Platform</div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}

      <div className={styles.rightPanel}>
        <Paper elevation={0} className={styles.loginCard}>
          <Typography className={styles.welcome}>
            Welcome Back
          </Typography>

          <Typography className={styles.subtitle}>
            Sign in to continue to TruthGrid
          </Typography>

          <form onSubmit={handleSubmit} className={styles.form}>
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlined />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              margin="normal"
              label="Password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              className={styles.loginButton}
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <Typography className={styles.registerText}>
            Don't have an account?

            <Link
              to="/register"
              className={styles.registerLink}
            >
              Register
            </Link>
          </Typography>
        </Paper>
      </div>
    </div>
  );
}