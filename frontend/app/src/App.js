import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EditPage from './Pages/EditPage';
import ListPage from './Pages/ListPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<ListPage />} />
        <Route path="/edit" element={<EditPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
