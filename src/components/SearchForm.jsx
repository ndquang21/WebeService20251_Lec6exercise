import { useState } from "react";

export default function SearchForm({ onChangeValue }) {
  const [keyword, setKeyword] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setKeyword(value); // lưu local state
    onChangeValue(value); // đẩy lên App
  };

  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ marginRight: 8 }}>Tìm kiếm: </label>
      <input
        type="text"
        placeholder="Nhập name hoặc username"
        value={keyword}
        onChange={handleChange}
        style={{ padding: 4 }}
      />
    </div>
  );
}
