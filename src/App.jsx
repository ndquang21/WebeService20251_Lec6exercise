import { useState } from "react";
import SearchForm from "./components/SearchForm.jsx";
import AddUser from "./components/AddUser.jsx";
import ResultTable from "./components/ResultTable.jsx";
import "./style.css";

export default function App() {
  const [kw, setKeyword] = useState("");
  const [newUser, setNewUser] = useState(null);

  const [nextId, setNextId] = useState(11);

  const handleAddUser = (user) => {
    const withId = { ...user, id: nextId };
    setNewUser(withId);
    setNextId(nextId + 1);
  };

  const handleDeleteUser = (id) => {
    setNewUser({ id, delete: true });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Quản lý người dùng</h1>

      <div className="search-box">
        <SearchForm onChangeValue={setKeyword} />
      </div>

      <div className="btn-add" onClick={() => setOpen(true)}>
        <AddUser onAdd={handleAddUser} />
      </div>

      <ResultTable
        keyword={kw}
        user={newUser}
        onAdded={() => setNewUser(null)}
        onDelete={handleDeleteUser}
      />
    </div>
  );
}
