import UserAvatar from "./UserAvatar"

function Navigation({ user, onLogout, onLogin }) {
  return (
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>

      <UserAvatar
        user={user}
        onLogout={onLogout}
        onLogin={onLogin}
      />
    </nav>
  );
}

export default Navigation;