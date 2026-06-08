import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Notes from "./pages/Notes";
import Quotes from "./pages/Quotes";
import Profile from "./pages/Profile";

import Tools from "./pages/tools/Tools";
import Pomodoro from "./pages/tools/Pomodoro";
import Timer from "./pages/tools/Timer";
import Calculator from "./pages/tools/Calculator";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/quotes" element={<Quotes />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/tools" element={<Tools />}>
          <Route path="pomodoro" element={<Pomodoro />} />
          <Route path="timer/:id" element={<Timer />} />
          <Route path="calculator" element={<Calculator />} />
        </Route>
      </Routes>
    </>
  );
}