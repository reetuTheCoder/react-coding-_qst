import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { fakeAuthAPI } from "./api/auth";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    // API call
    const userData = await fakeAuthAPI(email, password);
    setUser(userData);
    setLoading(false);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <div>
      <Header user={user} loading={loading} onLogin={login} onLogout={logout} />
      <Sidebar user={user} />
      <MainContent user={user} />
      <Footer user={user} />
    </div>
  );
}

export default App;
