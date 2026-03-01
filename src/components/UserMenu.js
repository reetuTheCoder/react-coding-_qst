function UserMenu({ user, loading, onLogin }) {
  if (loading) return <span>Loading...</span>;

  return (
    <div>
      {!user && (
        <button onClick={() => onLogin("test@mail.com", "123456")}>
          Login
        </button>
      )}
    </div>
  );
}

export default UserMenu;