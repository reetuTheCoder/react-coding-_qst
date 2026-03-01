function MenuItems({ user }) {
  return (
    <ul>
      <li>Dashboard</li>
      {user && <li>My Account</li>}
      <li>Settings</li>
    </ul>
  );
}

export default MenuItems;