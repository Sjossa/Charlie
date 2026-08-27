import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./provider/authProvider.tsx";

import Footer from "./components/Footer.tsx";
import Header from "./components/Header";
import Generateur from "./pages/Generateur";
import Profil from "./pages/Profil";

function App() {
  return (
    <AuthProvider>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Generateur />} />

          <Route path="/profil" element={<Profil />} />
        </Routes>
      </main>

      <Footer />
    </AuthProvider>
  );
}

export default App;
