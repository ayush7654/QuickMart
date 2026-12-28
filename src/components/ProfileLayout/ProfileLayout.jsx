import { NavLink, Outlet } from "react-router-dom";
import './ProfileLayout.css'
import ProfileSidebar from "./ProfileSidebar/ProfileSidebar";

const PROFILE_LINKS = [
  { label: "Overview", to: "/profile", end: true },
  { label: "Orders", to: "/profile/orders" },
  { label: "Wishlist", to: "/profile/wishlist" },
];

export default function ProfileLayout() {
  return (
    <div className="profile-shell">
         <ProfileSidebar/>

      <main className="profile-content">
        <Outlet />

       
      </main>
    </div>
  );
}