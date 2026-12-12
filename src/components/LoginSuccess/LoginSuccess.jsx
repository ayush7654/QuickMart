import React from "react";
import "./LoginSuccess.css";

export default function LoginSuccess({
  userName = "Alex",
  workspaceName = "Studio Workspace",
  onContinue,
  onSignOut,
}) {
  return (
    <div className="login-success-page">
      <div className="login-success-card">
        <div className="login-success-badge">
          <svg
            className="login-success-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <div className="login-success-content">
          <span className="login-success-pill">
            <span className="login-success-dot" />
            Authenticated
          </span>
          <h1 className="login-success-title">Welcome back, {userName}</h1>
          <p className="login-success-subtitle">
            You&apos;re signed in to{" "}
            <strong className="login-success-workspace">{workspaceName}</strong>.
            Your session is active.
          </p>
        </div>

        <div className="login-success-actions">
          <button
            type="button"
            onClick={onContinue}
            className="btn-primary"
          >
            Continue to Dashboard
          </button>

          {onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              className="btn-secondary"
            >
              Switch Account
            </button>
          )}
        </div>
      </div>
    </div>
  );
}