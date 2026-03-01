import Logo from "./Logo";
import Navigation from "./Navigation";
import UserMenu from "./UserMenu";

function Header({ user, loading, onLogin, onLogout }) {
  return (
    <header>
      <Logo />
      <Navigation user={user} onLogout={onLogout} onLogin={onLogin} />
      <UserMenu user={user} loading={loading} onLogin={onLogin} />
    </header>
  );
}

export default Header;