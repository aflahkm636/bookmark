import React from "react";
import Home from "./components/Home";
import { Route, Routes } from "react-router-dom";
import Form from "./Form";
import "./App.css"

function App() {
    
    return (
        <div>
            <Routes>
              <Route path="/" element={<Home />}></Route>
              <Route path="/form" element={<Form/>}></Route>
            </Routes>
            
        </div>
    );
}

export default App;
