import React from 'react';
import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Inicio } from "./components/Inicio";
import { Menu } from "./components/Menu";
import { Footer } from "./components/Footer";
import { ModalDialog } from "./components/ModalDialog";
import  Miembros  from "./components/miembros/Miembros";
import  Instructores  from "./components/instructores/Instructores";
import Equipos from "./components/equipos/Equipos";
import { GymManager } from "./components/GymManager";
import Clases from "./components/clases/Clases";

function App() {
  return (
    <>
      <BrowserRouter>
        <ModalDialog />
        <Menu />
        <div className="divBody">
          <Routes>
            <Route path="/inicio" element={<Inicio />} />
            <Route
              path="/gym/*"
              element={
                <GymManager>
                  <Routes>
                    <Route path="miembros" element={<Miembros />} />
                    <Route path="instructores" element={<Instructores />} />
                    <Route path="clases" element={<Clases />} />
                    <Route path="equipos" element={<Equipos />} />
                  </Routes>
                </GymManager>
              }
            />
            <Route path="*" element={<Navigate to="/inicio" replace />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
