import UserProfile from "./UserProfile";
import MenuItems from "./MenuItems";
import RecentActivity from "./RecentActivity";

function Sidebar({ user }) {
  return (
    <aside>
      {user && <UserProfile user={user} />}
      <MenuItems user={user} />
      <RecentActivity user={user} />
    </aside>
  );
}

export default Sidebar;