import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import CreateTaskForm from "./pages/CreateTaskForm";
import Tasks from "./pages/Tasks";
import Search from "./pages/Search";
import Admin_Create from "./pages/Admin_Create";

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Login */}
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
      />

      {/* Register */}
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" /> : <Register />}
      />

      {/* Admin create */}
      <Route
        path="/admin"
        element={isAuthenticated ? <Admin_Create /> : <Navigate to="/" />}
      />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={isAuthenticated ? <Dashboard /> : <Navigate to="/" />}
      />

      {/* Tasks */}
      <Route
        path="/task"
        element={isAuthenticated ? <Tasks /> : <Navigate to="/" />}
      />

      {/* TaskForm */}
      <Route
        path="/CreateTask"
        element={isAuthenticated ? <CreateTaskForm /> : <Navigate to="/" />}
      />

      {/* Search */}
      <Route
        path="/search"
        element={isAuthenticated ? <Search /> : <Navigate to="/" />}
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={isAuthenticated ? <Profile /> : <Navigate to="/" />}
      />

      {/* Invalid routes */}
      {/* <Route path="*" element={<Navigate to="/" replace />} /> */}
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
