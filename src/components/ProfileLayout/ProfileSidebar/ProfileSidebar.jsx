import { NavLink } from "react-router-dom";
import "./ProfileSidebar.css";

const NAV_ITEMS = [
  { label: "Order history", to: "/profile/orders" },
  { label: "Wishlist", to: "/profile/wishlist" },
  { label: "Account details", to: "/profile/details"},
  { label: "Marketing preferences", to: "/profile/marketing" },
  { label: "Request a repair", to: "/profile/repairs" },
];

export default function ProfileSidebar({
  userName = "Ayush",
  userEmail = "1ayushshrivastava@gmail.com",
  onSignOut,
  helpUrl = "/help",
}) {
  return (
    <aside className="profile-sidebar">
      <div className="sidebar-header">
        <p className="sidebar-eyebrow">MY ACCOUNT</p>
        <h2 className="sidebar-greeting">Hello, {userName}</h2>
        <p className="sidebar-email">{userEmail}</p>
      </div>

      <nav className="sidebar-nav" aria-label="Account navigation">
        {NAV_ITEMS.map(({ label, to, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? "sidebar-link is-active" : "sidebar-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-actions">
        <button type="button" className="sidebar-text-btn" onClick={onSignOut}>
          Sign out
        </button>

        <div className="sidebar-help">
          <p className="sidebar-eyebrow">NEED HELP?</p>
          <a href={helpUrl} className="sidebar-text-link">
            Help Centre
          </a>
        </div>
      </div>
    </aside>
  );
}