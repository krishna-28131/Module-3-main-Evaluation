import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Note: Ye files 'src/components/Context/' folder mein honi chahiye
import { AuthProvider } from "./components/Context/AuthContext.jsx";
import { RestaurantProvider } from "./components/Context/RestaurantContext.jsx";

// Pages
import LoginPage from "./components/Pages/Loginpage.jsx"; 
import AdminDashboard from "./components/Pages/AdminDashboard.jsx";
import CustomerDashboard from "./components/Pages/CustomerDashboard.jsx";
import UpdateRestaurant from "./components/Pages/UpdateRestaurant.jsx";

// Protected Route
import ProtectedRoute from "./components/Routes/ProtectedRoute.jsx";

function App() {
  return (
    <AuthProvider>
      <RestaurantProvider>
        <BrowserRouter>
          <Routes>
            {/* Login page */}
            <Route path="/login" element={<LoginPage />} />

            {/* Admin dashboard (protected) */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Customer dashboard (protected) */}
            <Route
              path="/customers/dashboard"
              element={
                <ProtectedRoute role="customer">
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Update restaurant page (protected) */}
            <Route
              path="/admin/restaurants/update/:id"
              element={
                <ProtectedRoute role="admin">
                  <UpdateRestaurant />
                </ProtectedRoute>
              }
            />

            {/* Default route: redirect to login */}
            <Route path="*" element={<LoginPage />} />
          </Routes>
        </BrowserRouter>
      </RestaurantProvider>
    </AuthProvider>
  );
}

export default App;