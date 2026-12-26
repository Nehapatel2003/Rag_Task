import { useState } from "react";

import {
    Brain,
    User,
    Mail,
    Lock,
    Building2,
    Eye,
    EyeOff,
    ArrowRight,
    ShieldCheck
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

import api from "../config/api";


export default function Register() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        organizationName: "",
        email: "",
        password: ""
    });


    // HANDLE INPUT
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // REGISTER ORGANIZATION ADMIN
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !form.name.trim() ||
            !form.organizationName.trim() ||
            !form.email.trim() ||
            !form.password
        ) {

            toast.error("Please fill in all fields");

            return;

        }


        if (form.password.length < 8) {

            toast.error("Password must contain at least 8 characters");

            return;

        }


        try {

            setLoading(true);

            const response = await api.post(
                "/api/auth/register",
                form
            );

            toast.success(
                response.data.message ||
                "Organization registered successfully"
            );

            // Go to login after registration
            navigate("/login");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-4 py-10">

            <div className="w-full max-w-md">


                {/* BRAND */}

                <div className="mb-7 text-center">

                    <Link to="/" className="inline-flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
                            <Brain size={27} />
                        </div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Knowledge<span className="text-indigo-600">AI</span>
                        </h1>

                    </Link>

                    <p className="mt-3 text-sm text-slate-500">
                        Create your organization's workspace
                    </p>

                </div>


                {/* REGISTER CARD */}

                <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-indigo-100/50 sm:p-9">

                    <div className="mb-7">

                        <h2 className="text-2xl font-bold text-slate-800">
                            Register Organization
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Create your admin account to get started.
                        </p>

                    </div>


                    <form onSubmit={handleSubmit} className="space-y-5">


                        {/* NAME */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Admin Full Name
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">

                                <User size={18} className="text-slate-400" />

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="w-full py-3 text-sm outline-none"
                                />

                            </div>

                        </div>


                        {/* ORGANIZATION NAME */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Organization Name
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">

                                <Building2 size={18} className="text-slate-400" />

                                <input
                                    type="text"
                                    name="organizationName"
                                    value={form.organizationName}
                                    onChange={handleChange}
                                    placeholder="Enter organization name"
                                    className="w-full py-3 text-sm outline-none"
                                />

                            </div>

                        </div>


                        {/* EMAIL */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Email Address
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">

                                <Mail size={18} className="text-slate-400" />

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@company.com"
                                    className="w-full py-3 text-sm outline-none"
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div>

                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Password
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">

                                <Lock size={18} className="text-slate-400" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 8 characters"
                                    className="w-full py-3 text-sm outline-none"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-slate-400 hover:text-indigo-600"
                                >

                                    {showPassword
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />
                                    }

                                </button>

                            </div>

                        </div>


                        {/* ROLE INFORMATION */}

                        <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">

                            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-indigo-600" />

                            <p className="text-xs leading-5 text-indigo-800">
                                The first account registered for your organization
                                will receive the Organization Admin role.
                            </p>

                        </div>


                        {/* SUBMIT */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {loading
                                ? "Creating Account..."
                                : <>
                                    Create Organization Account
                                    <ArrowRight size={18} />
                                </>
                            }

                        </button>

                    </form>


                    {/* LOGIN LINK */}

                    <p className="mt-7 text-center text-sm text-slate-500">

                        Already have an account?

                        <Link
                            to="/login"
                            className="ml-1 font-bold text-indigo-600 hover:text-indigo-700"
                        >
                            Login here
                        </Link>

                    </p>

                </div>


                {/* FOOTER */}

                <p className="mt-6 text-center text-xs text-slate-400">
                    Secure access to your organization's knowledge workspace.
                </p>

            </div>

        </div>

    );

}