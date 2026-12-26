import { useState } from 'react';
import { Brain, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../config/api';
import authStore from '../store/authStore';

const rolePaths = {
    'Super Admin': '/superadmin/dashboard',
    'Organization Admin': '/admin/dashboard',
    'Knowledge Manager': '/knowledge-manager/dashboard',
    Employee: '/employee/dashboard'
};

export default function Login() {

    const [form, setForm] = useState({
        email: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const setUser = authStore((state) => state.setUser);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!form.email || !form.password) {
            return toast.error('Enter your email and password');
        }

        try {

            setLoading(true);

            const loginResponse = await api.post('/api/auth/login', form);

            const user = loginResponse.data.user;

            setUser(user);

            // Save token expiry time (15 minutes)
            const expiryTime = Date.now() + 15 * 60 * 1000;

            localStorage.setItem('tokenExpiry', expiryTime);

            // Automatically redirect when token expires
            setTimeout(() => {

                localStorage.removeItem('tokenExpiry');

                authStore.getState().clearUser();

                window.location.href = '/';

            }, 15 * 60 * 1000);

            toast.success(loginResponse.data.message || 'Login successful');

            navigate(rolePaths[user.role] || '/', {
                replace: true
            });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                'Login failed. Check backend connection.'
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="login-page">

            <div className="login-decoration decoration-one" />
            <div className="login-decoration decoration-two" />

            <section className="login-card">

                <div className="login-brand">

                    <div className="brand-icon large">
                        <Brain size={28} />
                    </div>

                    <h1>
                        Knowledge<span className="brand-light">AI</span>
                    </h1>

                    <p>Enterprise Knowledge Assistant</p>

                </div>

                <div className="login-heading">

                    <h2>Welcome back</h2>

                    <p>Sign in to continue to your workspace.</p>

                </div>

                <form onSubmit={handleSubmit} className="form-stack">

                    <label>Email address</label>

                    <div className="input-icon">

                        <Mail size={18} />

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            autoComplete="username"
                        />

                    </div>

                    <label>Password</label>

                    <div className="input-icon">

                        <Lock size={18} />

                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                        />

                        <button
                            type="button"
                            className="eye-button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword
                                ? <EyeOff size={18} />
                                : <Eye size={18} />
                            }
                        </button>

                    </div>

                    <button
                        className="button primary login-submit"
                        disabled={loading}
                    >

                        {loading
                            ? 'Signing in...'
                            : <>Sign in <ArrowRight size={17} /></>
                        }

                    </button>

                </form>

                <p className="login-foot">
                    Secure access for your organization
                </p>

            </section>

        </div>
    );
}