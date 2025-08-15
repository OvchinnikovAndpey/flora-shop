import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/global.css";
import Layout from "./components/Layout/Layout";
import Footer from './components/Footer/Footer';

const App: React.FC = () => {
  return (
    <BrowserRouter>
    <Layout>
      <Routes>
        <Route/>
      </Routes>
    </Layout>
    </BrowserRouter>
    
  )
} 


export default App
