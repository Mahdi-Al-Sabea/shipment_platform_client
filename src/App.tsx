import {
  Navigate,
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import { Outlet } from "react-router-dom";
import Main from "./components/pages/Main";
import SignIn from "./components/pages/SignIn";
import SignUp from "./components/pages/SignUp";
import { useAuth } from "./hooks/UserContext";

const PrivateRoute = () => {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return <div>Loading...</div>; // or a spinner
  }

  console.log("PrivateRoute check, user:", user);

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return <Outlet />;
};

function App() {
  return (
    // 4. Router Setup (No change needed here, it's correct)
    <Router>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Main />} />
        </Route>

        <Route path="*" element={<div>404 - Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
