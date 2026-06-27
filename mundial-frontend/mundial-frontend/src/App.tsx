import {
  BrowserRouter,

  Routes,
  Route
}
  from "react-router-dom";

import Login from "./pages/Login";
import Results from "./pages/Results";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {

  return (

   <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/results"
          element={

            <ProtectedRoute>

              <Results />

            </ProtectedRoute>

          }
        />

      </Routes>

    </BrowserRouter>

  )

}