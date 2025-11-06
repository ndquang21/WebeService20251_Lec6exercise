import { useState } from "react";
import "../style.css";

export default function AddUser({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !username.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    onAdd({ name, username });
    setName("");
    setUsername("");
    setOpen(false);
  };

  return (
    <div>
      <button className="btn-add" onClick={() => setOpen(true)}>
        Thêm người dùng
      </button>

      {open && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Thêm người dùng</h3>

            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <div className="modal-buttons">
              <button className="btn-primary" onClick={handleAdd}>
                Lưu
              </button>
              <button className="btn-secondary" onClick={() => setOpen(false)}>
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
