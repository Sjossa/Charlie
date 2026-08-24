import Generateur from "./pages/Generateur";
import { AuthProvider } from "./provider/authProvider.tsx";

function App() {
  return (
    <AuthProvider>
      <Generateur />
    </AuthProvider>
  );
}

export default App;
