import React, { useEffect, useMemo, useState } from "react";
import MainPage from "./MainPage";
import "./Landing.css";

const getRouteFromHash = () => (window.location.hash === "#main" ? "main" : "landing");

function LandingPage({ onStart }) {
    const metrics = useMemo(() => [
        { label: "Contract-first Workflow", value: "Soroban Native" },
        { label: "Team Resolution Speed", value: "2.4x Faster" },
        { label: "Audit Trail", value: "Immutable" },
    ], []);

    return (
        <main className="landing-root">
            <div className="landing-glow landing-glow-a" />
            <div className="landing-glow landing-glow-b" />

            <section className="landing-shell">
                <header className="landing-nav">
                    <p className="landing-brand">Stellar Issue Tracker</p>
                    <button type="button" className="landing-ghost" onClick={onStart}>
                        Open App
                    </button>
                </header>

                <div className="landing-grid">
                    <div className="landing-copy">
                        <p className="landing-kicker">Project 19 · Soroban dApp</p>
                        <h1>Track, assign, and resolve support issues on-chain.</h1>
                        <p className="landing-subtitle">
                            Purpose-built for transparent operations teams. Keep every ticket event tamper-proof,
                            searchable, and tied to wallet identities.
                        </p>

                        <div className="landing-actions">
                            <button type="button" className="landing-cta" onClick={onStart}>
                                Launch Main Dashboard
                            </button>
                            <span className="landing-hint">No setup wizard. Jump straight into the tracker.</span>
                        </div>

                        <div className="landing-metrics">
                            {metrics.map((item) => (
                                <article key={item.label} className="metric-card">
                                    <p>{item.label}</p>
                                    <h3>{item.value}</h3>
                                </article>
                            ))}
                        </div>
                    </div>

                    <aside className="landing-preview" aria-label="Platform preview">
                        <div className="preview-top">
                            <span className="dot" />
                            <span className="dot" />
                            <span className="dot" />
                            <p>stellar://tickets/live</p>
                        </div>
                        <div className="preview-body">
                            <div className="preview-item">
                                <p>Critical Login Error</p>
                                <span>Assigned to G...R7D1</span>
                            </div>
                            <div className="preview-item">
                                <p>Billing Inquiry</p>
                                <span>Response posted 3m ago</span>
                            </div>
                            <div className="preview-item">
                                <p>Wallet Verification</p>
                                <span>Escalated to admin</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}

export default function App() {
    const [route, setRoute] = useState(getRouteFromHash);

    useEffect(() => {
        const onHashChange = () => setRoute(getRouteFromHash());
        window.addEventListener("hashchange", onHashChange);
        return () => window.removeEventListener("hashchange", onHashChange);
    }, []);

    const goToMain = () => {
        window.location.hash = "main";
    };

    const goToLanding = () => {
        window.location.hash = "";
    };

    if (route === "main") {
        return <MainPage onBackHome={goToLanding} />;
    }

    return <LandingPage onStart={goToMain} />;
}