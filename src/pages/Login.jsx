import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/mockApi.js';
import { useApp } from '../state/AppContext.jsx';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { dispatch } = useApp();
  const [form, setForm] = useState({ email: 'demo@eshop.dev', password: 'password123' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!form.email.includes('@') || form.password.length < 6) {
      setError('Enter a valid email and password with at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      const result = await loginUser(form.email, form.password);
      dispatch({ type: 'LOGIN', payload: result });
      dispatch({ type: 'TOAST', payload: 'Signed in successfully' });
      navigate(location.state?.from || '/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Welcome back</p>
        <h1>Login to E-SHOP</h1>
        {error && <div className="form-error">{error}</div>}
        <label>Email<input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
        <label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
        <button className="primary" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
        <p>New here? <Link to="/register">Create an account</Link></p>
      </form>
    </section>
  );
}
