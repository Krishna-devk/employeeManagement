import React from "react";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Employee from "./components/Employee";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <BrowserRouter>
    <ToastContainer position="top-right" autoClose={3000} />
      <div className="min-h-screen flex flex-col">
        <Header />

          <div className="grow">
        <Routes>
          <Route
            path="/"
            element={
              
                <ListEmployeeComponent />
              
            }
          />
          <Route
            path="/add-employee"
            element={
              <Employee/>
            }
          />
          <Route
          path="/update-employee/:id"
          element={<Employee/>}
          />
        </Routes>
          </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
