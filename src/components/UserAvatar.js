function UserAvatar({ user, onLogout, onLogin }) {
  return (
    <div className="avatar">
      {user && (
        <>
          <img src={user.avatar} alt={user.name} width="40" />
          <span>{user.name}</span>
          <button onClick={onLogout}>Logout</button>
        </>
      )}
    </div>
  );
}

export default UserAvatar;