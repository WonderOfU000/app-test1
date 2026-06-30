import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function RegisterPage() {
  const navigate = useNavigate();
  const { register, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const passwordStrength = useMemo(() => {
    if (!form.password) return { label: '', score: 0 };
    const score = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((rule) => rule.test(form.password)).length;
    if (score <= 1) return { label: 'Weak', score: 1 };
    if (score === 2) return { label: 'Fair', score: 2 };
    if (score === 3) return { label: 'Good', score: 3 };
    return { label: 'Strong', score: 4 };
  }, [form.password]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setStatusMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.username.trim()) nextErrors.username = 'Username is required';
    else if (form.username.length < 3) nextErrors.username = 'Username must be at least 3 characters';

    if (!form.email.trim()) nextErrors.email = 'Email is required';
    else if (!validateEmail(form.email)) nextErrors.email = 'Enter a valid email address';

    if (!form.password) nextErrors.password = 'Password is required';
    else if (form.password.length < 8) nextErrors.password = 'Password must be at least 8 characters';

    if (!form.confirmPassword) nextErrors.confirmPassword = 'Confirm your password';
    else if (form.password !== form.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await register({ username: form.username, email: form.email, password: form.password });
      setStatusMessage('Account created successfully!');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const message = error.message || 'Unable to create your account right now.';
      setStatusMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card auth-card--wide">
        <div className="auth-card__header">
          <span className="eyebrow">Create account</span>
          <h1>Join GameLink</h1>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Username</span>
            <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Your gamer tag" />
            {errors.username ? <small className="field-error">{errors.username}</small> : null}
          </label>

          <label className="field">
            <span>Email</span>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            {errors.email ? <small className="field-error">{errors.email}</small> : null}
          </label>

          <label className="field">
            <span>Password</span>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a password"
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((prev) => !prev)}>
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password ? <small className="field-error">{errors.password}</small> : null}
          </label>

          <label className="field">
            <span>Confirm Password</span>
            <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat your password" />
            {errors.confirmPassword ? <small className="field-error">{errors.confirmPassword}</small> : null}
          </label>

          <div className="auth-row auth-row--between">
            <span className={`password-strength password-strength--${passwordStrength.score}`}>
              {passwordStrength.label || 'Strength'}
            </span>
            <span className="password-hint">8+ chars with mix</span>
          </div>

          {statusMessage ? <p className="auth-message" role="alert">{statusMessage}</p> : null}

          <button className="btn-primary auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div className="auth-footer">
          <span>Already have an account?</span>
          <Link to="/login">Log in</Link>
        </div>
      </div>
    </section>
  );
}

export default RegisterPage;
