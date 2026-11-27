
"use client";

import { useState } from "react";

const EXPIRY_OPTIONS = [
    { label: "5 Minutes", value: 300 },
    { label: "1 Hour", value: 3600 },
    { label: "1 Day", value: 86400 },
    { label: "7 Days", value: 604800 },
];

const VIEW_OPTIONS = [1, 5, 10, 50];

export default function Home() {
    const [content, setContent] = useState("");
    const [ttl, setTtl] = useState(3600);
    const [maxViews, setMaxViews] = useState(10);
    const [shareUrl, setShareUrl] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    async function createPaste() {
        if (!content.trim()) {
            setError("Please enter some text before creating a paste.");
            return;
        }

        setLoading(true);
        setError("");
        setShareUrl("");
        setCopied(false);

        try {
            const response = await fetch("/api/pastes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    content,
                    ttl_seconds: ttl,
                    max_views: maxViews,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to create paste.");
            }

            setShareUrl(data.url);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    async function copyLink() {
        try {
            await navigator.clipboard.writeText(shareUrl);
            setCopied(true);
        } catch {
            setError("Unable to copy link. Please copy it manually.");
        }
    }

    return (
        <main className="page">
            <header className="navbar">
                <a href="/" className="logo">
                    <span className="logo-icon">P</span>
                    PasteFlow
                </a>

                <span className="nav-label">Simple text sharing</span>
            </header>

            <section className="hero">
                <div className="hero-tag">FAST · SIMPLE · SECURE</div>

                <h1>
                    Share text.
                    <br />
                    <span>Not screenshots.</span>
                </h1>

                <p className="subtitle">
                    Create a paste, get a link, and share your text
                    with anyone. No account required.
                </p>

                <div className="editor-card">
                    <div className="editor-header">
                        <span className="editor-title">
                            Create a new paste
                        </span>

                        <span className="character-count">
                            {content.length} characters
                        </span>
                    </div>

                    <textarea
                        className="paste-input"
                        placeholder="Start typing or paste your text here..."
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />

                    <div className="settings">
                        <div className="setting">
                            <label htmlFor="expiry">EXPIRATION</label>

                            <select
                                id="expiry"
                                value={ttl}
                                onChange={(e) =>
                                    setTtl(Number(e.target.value))
                                }
                            >
                                {EXPIRY_OPTIONS.map((option) => (
                                    <option
                                        key={option.value}
                                        value={option.value}
                                    >
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="setting">
                            <label htmlFor="views">MAXIMUM VIEWS</label>

                            <select
                                id="views"
                                value={maxViews}
                                onChange={(e) =>
                                    setMaxViews(Number(e.target.value))
                                }
                            >
                                {VIEW_OPTIONS.map((value) => (
                                    <option key={value} value={value}>
                                        {value} views
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button
                        className="create-button"
                        onClick={createPaste}
                        disabled={loading}
                    >
                        {loading ? "Creating paste..." : "Create Paste →"}
                    </button>

                    {shareUrl && (
                        <div className="share-result">
                            <div className="success-label">
                                ✓ Your paste is ready!
                            </div>

                            <div className="share-link">
                                <a
                                    href={shareUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {shareUrl}
                                </a>

                                <button onClick={copyLink}>
                                    {copied ? "Copied!" : "Copy"}
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div className="features">
                    <div className="feature">
                        <span>⚡</span>
                        <div>
                            <strong>Instant sharing</strong>
                            <p>Generate links in seconds</p>
                        </div>
                    </div>

                    <div className="feature">
                        <span>🔒</span>
                        <div>
                            <strong>View limits</strong>
                            <p>Control how many times it's viewed</p>
                        </div>
                    </div>

                    <div className="feature">
                        <span>⌛</span>
                        <div>
                            <strong>Auto expiration</strong>
                            <p>Set when your paste expires</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer>
                © 2026 PasteFlow. Simple and secure text sharing.
            </footer>

            <style jsx>{`
                * {
                    box-sizing: border-box;
                }

                .page {
                    min-height: 100vh;
                    background: #f5f7fb;
                    color: #172033;
                    font-family: Arial, sans-serif;
                    display: flex;
                    flex-direction: column;
                }

                .navbar {
                    height: 76px;
                    padding: 0 8%;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    border-bottom: 1px solid #e7eaf0;
                    background: #ffffff;
                }

                .logo {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    font-size: 21px;
                    font-weight: 700;
                    color: #172033;
                    text-decoration: none;
                }

                .logo-icon {
                    width: 36px;
                    height: 36px;
                    border-radius: 10px;
                    background: #172033;
                    color: white;
                    display: grid;
                    place-items: center;
                }

                .nav-label {
                    color: #788196;
                    font-size: 13px;
                }

                .hero {
                    width: min(760px, 90%);
                    margin: 65px auto;
                    text-align: center;
                    flex: 1;
                }

                .hero-tag {
                    display: inline-block;
                    padding: 8px 14px;
                    background: #e9edf5;
                    color: #34435e;
                    border-radius: 20px;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 1.5px;
                }

                h1 {
                    font-size: clamp(40px, 7vw, 62px);
                    line-height: 1.12;
                    letter-spacing: -2px;
                    margin: 24px 0 16px;
                }

                h1 span {
                    color: #64748b;
                }

                .subtitle {
                    max-width: 510px;
                    margin: 0 auto 35px;
                    color: #788196;
                    font-size: 16px;
                    line-height: 1.7;
                }

                .editor-card {
                    background: white;
                    border: 1px solid #e5e9f0;
                    border-radius: 16px;
                    padding: 25px;
                    text-align: left;
                    box-shadow: 0 12px 35px rgba(20, 35, 60, 0.05);
                }

                .editor-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .editor-title {
                    font-weight: 700;
                    font-size: 15px;
                }

                .character-count {
                    font-size: 12px;
                    color: #929bad;
                }

                .paste-input {
                    width: 100%;
                    min-height: 220px;
                    resize: vertical;
                    border: 1px solid #e5e9f0;
                    border-radius: 10px;
                    padding: 17px;
                    font-family: Consolas, monospace;
                    font-size: 14px;
                    line-height: 1.6;
                    outline: none;
                    color: #263248;
                }

                .paste-input:focus {
                    border-color: #64748b;
                }

                .settings {
                    display: flex;
                    gap: 20px;
                    margin: 22px 0;
                }

                .setting {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    gap: 9px;
                }

                .setting label {
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 1px;
                    color: #788196;
                }

                .setting select {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid #e5e9f0;
                    border-radius: 8px;
                    background: white;
                    color: #263248;
                    font-size: 13px;
                    outline: none;
                }

                .create-button {
                    width: 100%;
                    padding: 15px;
                    background: #172033;
                    color: white;
                    border: none;
                    border-radius: 9px;
                    font-size: 15px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: background 0.2s;
                }

                .create-button:hover {
                    background: #34435e;
                }

                .create-button:disabled {
                    opacity: 0.6;
                    cursor: not-allowed;
                }

                .error-message {
                    color: #c0392b;
                    font-size: 13px;
                    margin-bottom: 15px;
                }

                .share-result {
                    margin-top: 20px;
                    padding: 16px;
                    border-radius: 10px;
                    background: #f1f5f9;
                }

                .success-label {
                    color: #246344;
                    font-weight: 700;
                    font-size: 13px;
                    margin-bottom: 12px;
                }

                .share-link {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: white;
                    padding: 8px;
                    border: 1px solid #e1e6ee;
                    border-radius: 8px;
                }

                .share-link a {
                    flex: 1;
                    min-width: 0;
                    overflow-wrap: anywhere;
                    color: #34435e;
                    font-size: 13px;
                    text-decoration: none;
                }

                .share-link button {
                    border: none;
                    border-radius: 6px;
                    padding: 9px 14px;
                    background: #172033;
                    color: white;
                    cursor: pointer;
                }

                .features {
                    display: flex;
                    justify-content: center;
                    gap: 30px;
                    margin-top: 35px;
                    text-align: left;
                }

                .feature {
                    display: flex;
                    gap: 10px;
                    align-items: flex-start;
                }

                .feature > span {
                    font-size: 20px;
                }

                .feature strong {
                    font-size: 12px;
                }

                .feature p {
                    margin: 5px 0 0;
                    color: #929bad;
                    font-size: 11px;
                }

                footer {
                    padding: 25px;
                    text-align: center;
                    color: #929bad;
                    font-size: 12px;
                    border-top: 1px solid #e7eaf0;
                }

                @media (max-width: 600px) {
                    .hero {
                        margin: 40px auto;
                    }

                    .editor-card {
                        padding: 17px;
                    }

                    .settings {
                        flex-direction: column;
                        gap: 15px;
                    }

                    .features {
                        flex-direction: column;
                        gap: 18px;
                        width: fit-content;
                        margin: 30px auto;
                    }

                    .nav-label {
                        display: none;
                    }
                }
            `}</style>
        </main>
    );
}
