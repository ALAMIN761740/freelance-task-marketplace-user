import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BrowseTasks from "./pages/BrowseTasks";
import TaskDetails from "./pages/TaskDetails";
import AddTask from "./pages/AddTask";
import MyTasks from "./pages/MyTasks";
import UpdateTask from "./pages/UpdateTask";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./routes/PrivateRoute";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<BrowseTasks />} />
        <Route path="/tasks/:id" element={<TaskDetails />} />

        {/* প্রটেক্টেড রাউট */}
        <Route path="/add-task" element={<PrivateRoute><AddTask /></PrivateRoute>} />
        <Route path="/my-tasks" element={<PrivateRoute><MyTasks /></PrivateRoute>} />
        <Route path="/update-task/:id" element={<PrivateRoute><UpdateTask /></PrivateRoute>} />

        {/* অথ */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

