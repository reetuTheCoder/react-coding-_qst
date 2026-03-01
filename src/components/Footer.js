function Footer({ user }) {
  return (
    <footer>
      <p>
        © 2026 MyApp {user && `| Logged in as ${user.name}`}
      </p>
    </footer>
  );
}

export default Footer;