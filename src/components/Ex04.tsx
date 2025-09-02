import React, { useState } from "react";

export default function Ex04() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");

  const validate = () => {
    let valid = true;

    if (!name.trim()) {
      setNameError("Trường này là bắt buộc");
      valid = false;
    } else {
      setNameError("");
    }

    if (!email.trim()) {
      setEmailError("Trường này là bắt buộc");
      valid = false;
    } else {
      setEmailError("");
    }

    return valid;
  };

  const changeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const changeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert("Gửi thành công!");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Họ tên</label>
          <input
            type="text"
            value={name}
            onChange={changeName}
            placeholder="Nhập họ tên..."
          />
          {nameError && <p style={{ color: "red" }}> {nameError}</p>}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={changeEmail}
            placeholder="example@gmail.com"
          />
          {emailError && <p style={{ color: "red" }}> {emailError}</p>}
        </div>

        <button type="submit">Gửi</button>
      </form>
    </div>
  );
}
