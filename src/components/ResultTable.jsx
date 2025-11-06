import { useEffect, useState } from "react";

export default function ResultTable({ keyword, user, onAdded, onDelete }) {
  const [data, setData] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // ✅ 1. Lấy dữ liệu từ API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (user && !user.delete) {
      setData((prev) => [...prev, user]);
      onAdded();
    }
  }, [user]);

  useEffect(() => {
    if (user && user.delete) {
      setData((prev) => prev.filter((item) => item.id !== user.id));
      onAdded();
    }
  }, [user]);

  const filtered = data.filter((item) => {
    if (!keyword) return true;
    return (
      item.name.toLowerCase().includes(keyword.toLowerCase()) ||
      item.username.toLowerCase().includes(keyword.toLowerCase())
    );
  });

  const handleSave = (updatedUser) => {
    setData((prev) =>
      prev.map((item) => (item.id === updatedUser.id ? updatedUser : item))
    );
    setEditingUser(null);
  };

  return (
    <div>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((u) =>
            editingUser && editingUser.id === u.id ? (
              <tr key={u.id}>
                <td>{u.id}</td>

                <td>
                  <input
                    type="text"
                    value={editingUser.name}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        name: e.target.value,
                      })
                    }
                  />
                </td>

                <td>
                  <input
                    type="text"
                    value={editingUser.username}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        username: e.target.value,
                      })
                    }
                  />
                </td>

                <td>
                  <button onClick={() => handleSave(editingUser)}>Save</button>
                </td>
                <td>
                  <button onClick={() => onDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ) : (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.username}</td>

                <td>
                  <button onClick={() => setEditingUser(u)}>Edit</button>
                </td>

                <td>
                  <button onClick={() => onDelete(u.id)}>Delete</button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
