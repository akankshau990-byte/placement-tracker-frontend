import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const backendUrl = "https://placement-tracker-backend-sik5.onrender.com";

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/auth/send-register-otp`, {
        name,
        email,
        password,
      });
      toast.success(res.data.message);
      setOtpSent(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyAndRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/auth/register`, {
        name,
        email,
        password,
        otp,
      });
      toast.success(res.data.message);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm p-4 border-0">
            <h3 className="text-center fw-bold mb-1">Create Account</h3>
            <p className="text-center text-muted small mb-4">
              Verify your real email to receive automated interview reminders
            </p>

            <form onSubmit={otpSent ? handleVerifyAndRegister : handleSendOtp}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={otpSent}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your real email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={otpSent}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Min 8 characters, no spaces"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={otpSent}
                  required
                />
              </div>

              {otpSent && (
                <div className="mb-3">
                  <label className="form-label fw-semibold text-primary">
                    Enter 6-Digit Email OTP
                  </label>
                  <input
                    type="text"
                    className="form-control border-primary"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                    required
                  />
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    className="btn btn-link btn-sm p-0 mt-1"
                    disabled={loading}
                  >
                    Resend OTP
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-100 fw-semibold"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : otpSent
                    ? "Verify OTP & Create Account"
                    : "Send Verification OTP"}
              </button>
            </form>

            <p className="text-center mt-3 mb-0 small">
              Already have an account? <Link to="/login">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
