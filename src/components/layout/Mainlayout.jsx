import React from "react";

import { Outlet } from "react-router";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";


export default function MainLayout() {
  return (
    <>
      <Navbar></Navbar>
      <main className="min-h-[calc(100vh-200px)]">
        
        <Outlet />
      </main>
      <Footer></Footer>
    </>
  );
}
