import {
    Brain,
    ShieldCheck,
    FileText,
    MessageSquare,
    Sparkles,
    ArrowRight,
    Search,
    Database,
    Zap,
    CheckCircle
} from "lucide-react";

import { Link } from "react-router-dom";

export default function Landing() {

    return (

        <div className="min-h-screen bg-white text-slate-800">

            {/* NAVBAR */}

            <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">

                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                    {/* LOGO */}

                    <Link to="/" className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                            <Brain size={25} />
                        </div>

                        <h1 className="text-xl font-bold tracking-tight">
                            Knowledge<span className="text-indigo-600">AI</span>
                        </h1>

                    </Link>


                    {/* NAVIGATION */}

                    <div className="flex items-center gap-3">

                        <Link
                            to="/login"
                            className="hidden rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
                        >
                            Get Started
                            <ArrowRight size={16} />
                        </Link>

                    </div>

                </div>

            </nav>


            {/* HERO SECTION */}

            <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-blue-50">

                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl"></div>

                <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl"></div>


                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">

                    {/* LEFT CONTENT */}

                    <div>

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">

                            <Sparkles size={16} />

                            AI-Powered Enterprise Knowledge Platform

                        </div>


                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

                            Your Organization's Knowledge,

                            <span className="block text-indigo-600">
                                One Intelligent Assistant.
                            </span>

                        </h1>


                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">

                            Bring your organizational documents together and
                            get intelligent, context-aware answers using
                            AI-powered search and retrieval.

                        </p>


                        {/* BUTTONS */}

                        <div className="mt-9 flex flex-wrap gap-4">

                            <Link
                                to="/register"
                                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-xl shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
                            >
                                Start for Your Organization
                                <ArrowRight size={19} />
                            </Link>


                            <Link
                                to="/login"
                                className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
                            >
                                Sign In
                            </Link>

                        </div>


                        {/* TRUST POINTS */}

                        <div className="mt-9 flex flex-wrap gap-5 text-sm text-slate-600">

                            <span className="flex items-center gap-2">
                                <CheckCircle size={17} className="text-green-600" />
                                Secure Access
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle size={17} className="text-green-600" />
                                Smart Document Search
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle size={17} className="text-green-600" />
                                AI-Powered Answers
                            </span>

                        </div>

                    </div>


                    {/* RIGHT VISUAL */}

                    <div className="relative mx-auto w-full max-w-xl">

                        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-indigo-200/50 sm:p-7">

                            {/* MOCK HEADER */}

                            <div className="mb-7 flex items-center justify-between border-b border-slate-100 pb-5">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
                                        <Brain size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-slate-800">
                                            Knowledge AI
                                        </h3>

                                        <p className="text-xs text-green-600">
                                            Intelligent Assistant
                                        </p>
                                    </div>

                                </div>

                                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                    Online
                                </span>

                            </div>


                            {/* USER QUESTION */}

                            <div className="mb-6 flex justify-end">

                                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-indigo-600 px-5 py-4 text-sm leading-6 text-white">

                                    What is our company's leave policy?

                                </div>

                            </div>


                            {/* AI ANSWER */}

                            <div className="flex gap-3">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                                    <BotIcon />
                                </div>

                                <div className="flex-1">

                                    <p className="mb-2 text-sm font-bold text-slate-800">
                                        Knowledge AI
                                    </p>

                                    <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-slate-50 p-4">

                                        <p className="text-sm leading-7 text-slate-600">

                                            According to your organization's
                                            HR policy document, employees
                                            are eligible for leave according
                                            to the company's leave guidelines.

                                        </p>


                                        {/* SOURCE */}

                                        <div className="mt-4 rounded-xl border border-indigo-100 bg-white p-3">

                                            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600">

                                                <FileText size={15} />

                                                Source Document

                                            </div>

                                            <p className="mt-2 text-xs font-semibold text-slate-700">
                                                HR-Policy.pdf
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Retrieved from your Knowledge Base
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* MOCK INPUT */}

                            <div className="mt-7 flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">

                                <span className="flex-1 text-sm text-slate-400">
                                    Ask your organization anything...
                                </span>

                                <div className="rounded-lg bg-indigo-600 p-2 text-white">
                                    <ArrowRight size={17} />
                                </div>

                            </div>

                        </div>


                        {/* FLOATING BADGE */}

                        <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:flex">

                            <div className="rounded-lg bg-green-100 p-2 text-green-600">
                                <ShieldCheck size={22} />
                            </div>

                            <div>
                                <p className="text-xs font-bold text-slate-800">
                                    Secure Knowledge
                                </p>

                                <p className="text-xs text-slate-500">
                                    Organization Based Access
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* FEATURES */}

            <section className="py-24">

                <div className="mx-auto max-w-7xl px-6">

                    <div className="mx-auto mb-16 max-w-2xl text-center">

                        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-indigo-600">
                            Platform Features
                        </p>

                        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            Everything Your Organization Needs
                        </h2>

                        <p className="mt-4 leading-7 text-slate-500">
                            Manage organizational knowledge and make
                            information easier to discover.
                        </p>

                    </div>


                    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">


                        {/* FEATURE 1 */}

                        <FeatureCard
                            icon={<Database size={25} />}
                            title="Centralized Knowledge"
                            description="Upload and organize organizational documents in dedicated knowledge bases."
                        />


                        {/* FEATURE 2 */}

                        <FeatureCard
                            icon={<Brain size={25} />}
                            title="AI-Powered Answers"
                            description="Ask natural language questions and receive answers based on your organization's documents."
                        />


                        {/* FEATURE 3 */}

                        <FeatureCard
                            icon={<Search size={25} />}
                            title="Intelligent Search"
                            description="Find relevant information using semantic search and document embeddings."
                        />


                        {/* FEATURE 4 */}

                        <FeatureCard
                            icon={<ShieldCheck size={25} />}
                            title="Role-Based Access"
                            description="Manage access for administrators, knowledge managers and employees."
                        />


                        {/* FEATURE 5 */}

                        <FeatureCard
                            icon={<FileText size={25} />}
                            title="Document Management"
                            description="Upload, manage and retrieve organizational documents from one place."
                        />


                        {/* FEATURE 6 */}

                        <FeatureCard
                            icon={<MessageSquare size={25} />}
                            title="Conversation History"
                            description="Keep track of previous questions and continue conversations whenever needed."
                        />

                    </div>

                </div>

            </section>


            {/* CTA */}

            <section className="bg-indigo-600 py-20">

                <div className="mx-auto max-w-4xl px-6 text-center">

                    <Sparkles size={35} className="mx-auto mb-5 text-indigo-200" />

                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                        Make Your Organizational Knowledge Smarter
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-indigo-100">
                        Start building an intelligent knowledge workspace
                        for your organization.
                    </p>

                    <Link
                        to="/register"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
                    >
                        Register Your Organization
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>


            {/* FOOTER */}

            <footer className="border-t border-slate-200 bg-white">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 sm:flex-row">

                    <div className="flex items-center gap-2">

                        <Brain size={21} className="text-indigo-600" />

                        <span className="font-bold">
                            Knowledge<span className="text-indigo-600">AI</span>
                        </span>

                    </div>

                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} KnowledgeAI. All rights reserved.
                    </p>

                </div>

            </footer>

        </div>

    );

}


// FEATURE CARD
function FeatureCard({ icon, title, description }) {

    return (

        <div className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                {icon}
            </div>

            <h3 className="text-lg font-bold text-slate-800">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-500">
                {description}
            </p>

        </div>

    );

}


// SMALL BOT ICON
function BotIcon() {
    return <Sparkles size={21} />;
}