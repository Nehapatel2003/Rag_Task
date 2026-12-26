import { useState, useEffect } from "react";

import {
    Plus,
    Send,
    MessageSquare,
    Trash2,
    Bot,
    UserRound,
    FileText,
    Sparkles,
    PanelLeftClose,
    Pencil,
    Search,
    MoreHorizontal,
    Menu,
    X,
    Clock,
    Brain
} from "lucide-react";

import { toast } from "react-toastify";
import api from "../config/api";
import authStore from "../store/authStore";

export default function Chatbot() {

    const user = authStore((state) => state.user);

    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [conversations, setConversations] = useState([]);

    const [conversationId, setConversationId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [historyLoading, setHistoryLoading] = useState(true);

    const [searchHistory, setSearchHistory] = useState("");
    const [menuId, setMenuId] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(true);


    // GET CONVERSATION HISTORY
    const getConversations = async () => {

        try {

            const response = await api.get("/api/conversations");

            setConversations(response.data.conversations || []);

        } catch (error) {

            console.log(error.message);

            toast.error("Unable to load chat history");

        } finally {

            setHistoryLoading(false);

        }

    };


    // OPEN OLD CONVERSATION
    const openConversation = async (id) => {

        if (loading) return;

        try {

            const response = await api.get(
                `/api/conversations/${id}/messages`
            );

            const oldMessages = (response.data.messages || []).map((item) => ({
                type: item.role,
                text: item.content,
                sources: item.sources || []
            }));

            setMessages(oldMessages);
            setConversationId(id);
            setQuestion("");
            setMenuId(null);

        } catch (error) {

            toast.error("Unable to load conversation");

        }

    };


    // NEW CONVERSATION
    const newConversation = () => {

        if (loading) return;

        setMessages([]);
        setQuestion("");
        setConversationId(null);
        setMenuId(null);

    };


    // RENAME CONVERSATION
    const renameConversation = async (id, oldTitle) => {

        const newTitle = window.prompt(
            "Enter conversation name:",
            oldTitle
        );

        if (!newTitle || !newTitle.trim()) return;

        try {

            await api.put(`/api/conversations/${id}/rename`, {
                title: newTitle.trim()
            });

            toast.success("Conversation renamed");

            await getConversations();

        } catch (error) {

            toast.error("Unable to rename conversation");

        }

        setMenuId(null);

    };


    // DELETE CONVERSATION
    const deleteConversation = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this conversation?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(`/api/conversations/${id}`);

            setConversations((prev) =>
                prev.filter((item) => item._id !== id)
            );

            if (conversationId === id) {
                setMessages([]);
                setConversationId(null);
            }

            toast.success("Conversation deleted");

        } catch (error) {

            toast.error("Unable to delete conversation");

        }

        setMenuId(null);

    };


    // ASK QUESTION
    const askQuestion = async (e) => {

        e.preventDefault();

        const text = question.trim();

        if (!text || loading) return;

        setMessages((prev) => [
            ...prev,
            {
                type: "user",
                text
            }
        ]);

        setQuestion("");
        setLoading(true);

        try {

            const response = await api.post("/api/query", {
                question: text,
                conversationId
            });

            setConversationId(response.data.conversationId);

            setMessages((prev) => [
                ...prev,
                {
                    type: "assistant",
                    text: response.data.answer,
                    sources: response.data.sources || [],
                    knowledgeBase: response.data.knowledgeBase
                }
            ]);

            await getConversations();

        } catch (error) {

            const errorMessage =
                error.response?.data?.message ||
                "Unable to get an answer. Please try again.";

            setMessages((prev) => [
                ...prev,
                {
                    type: "error",
                    text: errorMessage
                }
            ]);

            toast.error(errorMessage);

        } finally {

            setLoading(false);

        }

    };


    // LOAD HISTORY WHEN PAGE OPENS
    useEffect(() => {

        getConversations();

    }, []);


    // FILTER CONVERSATIONS
    const filteredConversations = conversations.filter((item) =>
        (item.title || "New Conversation")
            .toLowerCase()
            .includes(searchHistory.toLowerCase())
    );


    // DATE GROUP
    const getDateGroup = (date) => {

        if (!date) return "Older";

        const today = new Date();

        const conversationDate = new Date(date);

        const todayStart = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        const conversationStart = new Date(
            conversationDate.getFullYear(),
            conversationDate.getMonth(),
            conversationDate.getDate()
        );

        const difference = Math.floor(
            (todayStart - conversationStart) / (1000 * 60 * 60 * 24)
        );

        if (difference === 0) return "Today";

        if (difference <= 7 && difference > 0) {
            return "Previous 7 Days";
        }

        return "Older";

    };


    // GROUP HISTORY
    const groupedConversations = {
        Today: filteredConversations.filter((item) =>
            getDateGroup(item.updatedAt || item.createdAt) === "Today"
        ),

        "Previous 7 Days": filteredConversations.filter((item) =>
            getDateGroup(item.updatedAt || item.createdAt) === "Previous 7 Days"
        ),

        Older: filteredConversations.filter((item) =>
            getDateGroup(item.updatedAt || item.createdAt) === "Older"
        )
    };


    return (

        <div className="flex h-[calc(100vh-145px)] min-h-[550px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">

            {/* SIDEBAR */}

            {sidebarOpen && (

                <aside className="flex w-[280px] shrink-0 flex-col bg-slate-950 text-white">

                    {/* BRAND */}

                    <div className="flex items-center justify-between border-b border-slate-800 px-5 py-5">

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-lg shadow-indigo-900">
                                <Brain size={23} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold tracking-tight">
                                    Knowledge<span className="text-indigo-400">AI</span>
                                </h2>

                                <p className="text-xs text-slate-400">
                                    AI Knowledge Assistant
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                            title="Close sidebar"
                        >
                            <PanelLeftClose size={19} />
                        </button>

                    </div>


                    {/* NEW CHAT */}

                    <div className="px-4 py-5">

                        <button
                            onClick={newConversation}
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950 transition hover:bg-indigo-500 disabled:opacity-50"
                        >
                            <Plus size={19} />
                            New Conversation
                        </button>

                    </div>


                    {/* SEARCH */}

                    <div className="px-4 pb-5">

                        <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-3">

                            <Search size={17} className="shrink-0 text-slate-400" />

                            <input
                                type="text"
                                value={searchHistory}
                                onChange={(e) => setSearchHistory(e.target.value)}
                                placeholder="Search conversations..."
                                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                            />

                            {searchHistory && (

                                <button
                                    onClick={() => setSearchHistory("")}
                                    className="text-slate-400 hover:text-white"
                                >
                                    <X size={15} />
                                </button>

                            )}

                        </div>

                    </div>


                    {/* HISTORY TITLE */}

                    <div className="flex items-center justify-between px-5 pb-3">

                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                            Recent Conversations
                        </h3>

                        <Clock size={15} className="text-slate-500" />

                    </div>


                    {/* HISTORY LIST */}

                    <div className="flex-1 overflow-y-auto px-3 pb-4">

                        {historyLoading ? (

                            <div className="py-8 text-center text-sm text-slate-400">
                                Loading conversations...
                            </div>

                        ) : filteredConversations.length === 0 ? (

                            <div className="px-4 py-10 text-center">

                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800">
                                    <MessageSquare size={22} className="text-slate-400" />
                                </div>

                                <p className="text-sm font-medium text-slate-300">
                                    {searchHistory
                                        ? "No matching conversations"
                                        : "No conversations yet"}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Start a new chat to see it here.
                                </p>

                            </div>

                        ) : (

                            Object.entries(groupedConversations).map(([group, items]) => (

                                items.length > 0 && (

                                    <div key={group} className="mb-5">

                                        <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                            {group}
                                        </p>

                                        {items.map((item) => (

                                            <div
                                                key={item._id}
                                                className={`group relative mb-1 flex items-center rounded-xl transition ${
                                                    conversationId === item._id
                                                        ? "bg-indigo-600/20 text-white"
                                                        : "text-slate-300 hover:bg-slate-800"
                                                }`}
                                            >

                                                <button
                                                    onClick={() => openConversation(item._id)}
                                                    className="flex min-w-0 flex-1 items-center gap-3 px-3 py-3 text-left"
                                                >

                                                    <MessageSquare
                                                        size={17}
                                                        className={`shrink-0 ${
                                                            conversationId === item._id
                                                                ? "text-indigo-400"
                                                                : "text-slate-500"
                                                        }`}
                                                    />

                                                    <span className="truncate text-sm">
                                                        {item.title || "New Conversation"}
                                                    </span>

                                                </button>


                                                {/* OPTIONS */}

                                                <button
                                                    onClick={() =>
                                                        setMenuId(
                                                            menuId === item._id
                                                                ? null
                                                                : item._id
                                                        )
                                                    }
                                                    className="mr-2 rounded-lg p-1.5 text-slate-400 opacity-0 transition hover:bg-slate-700 hover:text-white group-hover:opacity-100"
                                                    title="Conversation options"
                                                >
                                                    <MoreHorizontal size={19} />
                                                </button>


                                                {/* DROPDOWN */}

                                                {menuId === item._id && (

                                                    <div className="absolute right-2 top-10 z-30 w-40 rounded-xl border border-slate-700 bg-slate-800 p-1.5 shadow-2xl">

                                                        <button
                                                            onClick={() =>
                                                                renameConversation(
                                                                    item._id,
                                                                    item.title
                                                                )
                                                            }
                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 transition hover:bg-slate-700"
                                                        >
                                                            <Pencil size={15} />
                                                            Rename
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                deleteConversation(item._id)
                                                            }
                                                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-red-400 transition hover:bg-red-500/10"
                                                        >
                                                            <Trash2 size={15} />
                                                            Delete
                                                        </button>

                                                    </div>

                                                )}

                                            </div>

                                        ))}

                                    </div>

                                )

                            ))

                        )}

                    </div>


                    {/* USER PROFILE */}

                    <div className="border-t border-slate-800 p-4">

                        <div className="flex items-center gap-3 rounded-xl bg-slate-900 p-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                                {user?.name?.charAt(0)?.toUpperCase() || "U"}
                            </div>

                            <div className="min-w-0">

                                <p className="truncate text-sm font-semibold text-white">
                                    {user?.name || "User"}
                                </p>

                                <p className="truncate text-xs text-slate-400">
                                    {user?.role || "Workspace member"}
                                </p>

                            </div>

                        </div>

                    </div>

                </aside>

            )}


            {/* MAIN CHAT */}

            <main className="flex min-w-0 flex-1 flex-col bg-slate-50">


                {/* HEADER */}

                <header className="flex h-[70px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-7">

                    <div className="flex items-center gap-3">

                        {!sidebarOpen && (

                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
                                title="Open sidebar"
                            >
                                <Menu size={21} />
                            </button>

                        )}

                        <div>
                            <h2 className="text-base font-bold text-slate-800">
                                AI Knowledge Assistant
                            </h2>

                            <p className="text-xs text-slate-500">
                                Your organization's intelligent workspace
                            </p>
                        </div>

                    </div>

                    <div className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 sm:flex">

                        <span className="h-2 w-2 rounded-full bg-emerald-500"></span>

                        <span className="text-xs font-semibold text-emerald-700">
                            RAG Powered
                        </span>

                    </div>

                </header>


                {/* MESSAGE AREA */}

                <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">

                    <div className="mx-auto max-w-4xl">


                        {/* EMPTY CHAT */}

                        {messages.length === 0 && (

                            <div className="flex min-h-[430px] flex-col items-center justify-center text-center">

                                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-indigo-600 shadow-sm">
                                    <Bot size={42} />
                                </div>

                                <h1 className="text-2xl font-bold text-slate-800">
                                    Hello, {user?.name?.split(" ")[0] || "there"}!
                                </h1>

                                <p className="mt-3 max-w-lg text-sm leading-6 text-slate-500">
                                    Ask anything about your organization's
                                    policies, processes, documents and guidelines.
                                </p>


                                {/* SUGGESTIONS */}

                                <div className="mt-8 grid w-full max-w-2xl gap-3 sm:grid-cols-3">

                                    <button
                                        onClick={() =>
                                            setQuestion("What are the important company policies?")
                                        }
                                        className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                                    >

                                        <FileText size={22} className="mb-4 text-indigo-600" />

                                        <p className="text-sm font-semibold text-slate-800">
                                            Company Policies
                                        </p>

                                        <p className="mt-2 text-xs leading-5 text-slate-500">
                                            Learn about company rules and policies.
                                        </p>

                                    </button>


                                    <button
                                        onClick={() =>
                                            setQuestion("Summarize the available HR guidelines.")
                                        }
                                        className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                                    >

                                        <MessageSquare size={22} className="mb-4 text-indigo-600" />

                                        <p className="text-sm font-semibold text-slate-800">
                                            HR Guidelines
                                        </p>

                                        <p className="mt-2 text-xs leading-5 text-slate-500">
                                            Explore HR information and guidelines.
                                        </p>

                                    </button>


                                    <button
                                        onClick={() =>
                                            setQuestion("What security rules should employees follow?")
                                        }
                                        className="rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
                                    >

                                        <Sparkles size={22} className="mb-4 text-indigo-600" />

                                        <p className="text-sm font-semibold text-slate-800">
                                            Security Rules
                                        </p>

                                        <p className="mt-2 text-xs leading-5 text-slate-500">
                                            Understand your organization's security rules.
                                        </p>

                                    </button>

                                </div>

                            </div>

                        )}


                        {/* CHAT MESSAGES */}

                        {messages.map((message, index) => (

                            <div
                                key={index}
                                className={`mb-8 flex gap-3 sm:gap-4 ${
                                    message.type === "user"
                                        ? "flex-row-reverse"
                                        : "flex-row"
                                }`}
                            >

                                {/* AVATAR */}

                                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                                    message.type === "user"
                                        ? "bg-indigo-600 text-white"
                                        : message.type === "error"
                                            ? "bg-red-100 text-red-600"
                                            : "bg-white text-indigo-600 shadow-sm"
                                }`}>

                                    {message.type === "user"
                                        ? <UserRound size={19} />
                                        : <Bot size={20} />
                                    }

                                </div>


                                {/* MESSAGE */}

                                <div className={`min-w-0 max-w-[85%] ${
                                    message.type === "user"
                                        ? "text-right"
                                        : "text-left"
                                }`}>

                                    <p className="mb-2 text-xs font-bold text-slate-500">
                                        {message.type === "user"
                                            ? "You"
                                            : message.type === "error"
                                                ? "Notice"
                                                : "Knowledge AI"
                                        }
                                    </p>

                                    <div className={`inline-block rounded-2xl px-5 py-3 text-left text-sm leading-7 shadow-sm ${
                                        message.type === "user"
                                            ? "rounded-tr-sm bg-indigo-600 text-white"
                                            : message.type === "error"
                                                ? "rounded-tl-sm border border-red-200 bg-red-50 text-red-700"
                                                : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                                    }`}>

                                        <p className="whitespace-pre-wrap">
                                            {message.text}
                                        </p>

                                    </div>


                                    {/* KNOWLEDGE BASE */}

                                    {message.knowledgeBase && (

                                        <p className="mt-2 text-xs text-slate-500">
                                            Knowledge Base:

                                            <strong className="ml-1 text-indigo-600">
                                                {message.knowledgeBase}
                                            </strong>
                                        </p>

                                    )}


                                    {/* SOURCES */}

                                    {message.sources?.length > 0 && (

                                        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-left">

                                            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-700">
                                                <FileText size={17} className="text-indigo-600" />
                                                Sources
                                            </div>

                                            {message.sources.map((source, i) => (

                                                <div
                                                    key={source._id || i}
                                                    className="mb-2 rounded-lg bg-slate-50 p-3 last:mb-0"
                                                >

                                                    <p className="text-xs font-semibold text-slate-700">
                                                        {source.document ||
                                                            source.originalName ||
                                                            `Source ${i + 1}`}
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-500">

                                                        {source.pageNumber
                                                            ? `Page ${source.pageNumber}`
                                                            : ""
                                                        }

                                                        {source.chunkIndex !== undefined
                                                            ? ` · Chunk ${source.chunkIndex}`
                                                            : ""
                                                        }

                                                    </p>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                </div>

                            </div>

                        ))}


                        {/* THINKING LOADER */}

                        {loading && (

                            <div className="mb-6 flex items-start gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-indigo-600 shadow-sm">
                                    <Bot size={20} />
                                </div>

                                <div>

                                    <p className="mb-2 text-xs font-bold text-slate-500">
                                        Knowledge AI
                                    </p>

                                    <div className="rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-5 py-3 text-sm text-slate-500 shadow-sm">
                                        Searching your organization's knowledge...
                                    </div>

                                </div>

                            </div>

                        )}

                    </div>

                </div>


                {/* INPUT AREA */}

                <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-5 sm:px-8">

                    <form
                        onSubmit={askQuestion}
                        className="mx-auto flex max-w-4xl items-center gap-3 rounded-2xl border border-slate-300 bg-slate-50 p-2 transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
                    >

                        <input
                            type="text"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            placeholder="Ask anything about your organization..."
                            disabled={loading}
                            className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                        />

                        <button
                            type="submit"
                            disabled={loading || !question.trim()}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                            title="Send message"
                        >
                            <Send size={19} />
                        </button>

                    </form>

                    <p className="mt-3 text-center text-[11px] text-slate-400">
                        AI-generated answers may need verification. Check the cited source documents.
                    </p>

                </div>

            </main>

        </div>

    );

}