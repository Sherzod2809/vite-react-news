import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import MainPage from "./assets/pages/main";
import LoginPage from "./assets/pages/admin/login";
import NotFoundPage from "./assets/pages/not-found-page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NewDetailPage from "./assets/pages/news-detail";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./assets/pages/admin/dashboard";

function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <>
            <Route path="/" element={<MainPage />} />
            <Route path="/news/:id" element={<NewDetailPage />} />
            <Route path="admin" element={<AdminLayout />}>
              <Route
                index
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="login" element={<LoginPage />} />
            </Route>
          </>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
