function MainContent({ user }) {
  return (
    <main>
      {user ? (
        <h2>Welcome back, {user.name}</h2>
      ) : (
        <h2>Please login</h2>
      )}
    </main>
  );
}

export default MainContent;