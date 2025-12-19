import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import MainPage from "./assets/pages/main";
import LoginPage from "./assets/pages/login";
import NotFoundPage from "./assets/pages/not-found-page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NewDetailPage from "./assets/pages/news-detail";

function App() {
  const isLoggedIn = true;
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {isLoggedIn ? (
            <>
              <Route path="/" element={<MainPage />} />
              <Route path="/news/:id" element={<NewDetailPage />} />
            </>
          ) : (
            <Route path="/" element={<LoginPage />} />
          )}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
