import React, { useRef, useState, useEffect } from 'react';
import CryptoJS from 'crypto-js';
import './Manager.css';

const Manager = () => {
  const secretKey = 'your-secret-key'; // Replace with a secure key

  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwords, setPasswords] = useState([]);
  const [copySuccess, setCopySuccess] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  useEffect(() => {
    const savedPasswords = JSON.parse(localStorage.getItem('passwords')) || [];
    setPasswords(savedPasswords);
  }, []);

  const encryptPassword = (password) =>
    CryptoJS.AES.encrypt(password, secretKey).toString();

  const decryptPassword = (ciphertext) =>
    CryptoJS.AES.decrypt(ciphertext, secretKey).toString(CryptoJS.enc.Utf8);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const savePassword = () => {
    const { site, username, password } = form;

    if (!site || !username || !password) {
      alert("All fields are required!");
      return;
    }

    const encryptedPassword = encryptPassword(password);
    let savedPasswords = [...passwords];

    if (editIndex !== null) {
      savedPasswords[editIndex] = { site, username, password: encryptedPassword };
    } else {
      savedPasswords.push({ site, username, password: encryptedPassword });
    }

    localStorage.setItem('passwords', JSON.stringify(savedPasswords));
    setPasswords(savedPasswords);
    setForm({ site: "", username: "", password: "" });
    setEditIndex(null);

    alert(editIndex !== null ? "Password updated successfully!" : "Password saved successfully!");
  };

  const copyToClipboard = (index) => {
    const decryptedPassword = decryptPassword(passwords[index].password);
    navigator.clipboard.writeText(decryptedPassword).then(() => {
      setCopySuccess("Copied to clipboard!");
      setTimeout(() => setCopySuccess(""), 2000);
    });
  };

  const editPassword = (index) => {
    const passwordToEdit = passwords[index];
    setForm({
      site: passwordToEdit.site,
      username: passwordToEdit.username,
      password: decryptPassword(passwordToEdit.password),
    });
    setEditIndex(index);
  };

  const deletePassword = (index) => {
    const newPasswords = passwords.filter((_, i) => i !== index);
    setPasswords(newPasswords);
    localStorage.setItem('passwords', JSON.stringify(newPasswords));
    setEditIndex(null);
    alert("Password deleted successfully!");
  };

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <>
      {/* Background and Container */}
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      <div className="mycontainer">
        <h1 className='text-4xl font-bold text-center glow-effect'>
          <span className='text-blue-500'>&lt;</span>
          <span className='text-white'>Note</span>
          <span className='text-blue-500'>Lock/&gt;</span>
        </h1>
        <p className='text-blue-500 text-lg text-center'>Your own Password Manager</p>

        <div className="text-black flex flex-col p-4 text-black gap-8">
          <input
            name="site"
            value={form.site}
            onChange={handleChange}
            placeholder='Enter website URL'
            className='rounded-full border border-blue-500 w-full p-4 py-1'
            type="text"
          />

          <div className="flex w-full justify-between gap-8">
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder='Enter Username'
              className='rounded-full border border-blue-500 w-full p-4 py-1'
              type="text"
            />

            <div className="relative w-full">
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder='Enter Password'
                className='rounded-full border border-blue-500 w-full p-4 py-1 pr-12'
                type={showPassword ? "text" : "password"}
              />
              <span
                className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                onClick={toggleShowPassword}
              >
                <img
                  src={showPassword ? "icons/eyeclosed.png" : "icons/eye.png"}
                  alt="Toggle Password"
                  width="24"
                  height="24"
                />
              </span>
            </div>
          </div>

          <div className="flex justify-center items-center gap-2">
            <button
              onClick={savePassword}
              className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-300 transition duration-300 gap-2 border border-white"
            >
              <lord-icon
                src="https://cdn.lordicon.com/hqymfzvj.json"
                colors="primary:#ffffff"
                trigger="hover">
              </lord-icon>
              {editIndex !== null ? "Update Password" : "Add Password"}
            </button>
          </div>
        </div>

        <div className="passwords mt-8">
          <h2 className='text-white text-2xl font-bold mb-4'>Your Passwords</h2>
          <table className="table-auto w-full text-white border border-gray-700 rounded-2xl overflow-hidden">
            <thead>
              <tr>
                <th className='p-2 border-b border-gray-600'>Website</th>
                <th className='p-2 border-b border-gray-600'>Username</th>
                <th className='p-2 border-b border-gray-600'>Password</th>
                <th className='p-2 border-b border-gray-600'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {passwords.length > 0 ? (
                passwords.map((entry, index) => (
                  <tr key={index}>
                    <td className='p-2 border-b border-gray-600'>{entry.site}</td>
                    <td className='p-2 border-b border-gray-600'>{entry.username}</td>
                    <td className='p-2 border-b border-gray-600'>••••••••</td>
                    <td className='p-2 border-b border-gray-600'>
                      <lord-icon
                        src="https://cdn.lordicon.com/lyrrgrsl.json"
                        trigger="hover"
                        colors="primary:#ffffff"
                        style={{ width: '24px', height: '24px', cursor: 'pointer', marginRight: '8px' }}
                        onClick={() => copyToClipboard(index)}
                      ></lord-icon>
                      <lord-icon
                        src="https://cdn.lordicon.com/wuvorxbv.json"
                        trigger="hover"
                        colors="primary:#ffffff"
                        style={{ width: '24px', height: '24px', cursor: 'pointer', marginRight: '8px' }}
                        onClick={() => editPassword(index)}
                      ></lord-icon>
                      <lord-icon
                        src="https://cdn.lordicon.com/wpyrrmcq.json"
                        trigger="hover"
                        colors="primary:#ffffff"
                        style={{ width: '24px', height: '24px', cursor: 'pointer' }}
                        onClick={() => deletePassword(index)}
                      ></lord-icon>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="p-4 text-white text-center">No passwords saved</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {copySuccess && (
          <div className="fixed bottom-4 right-4 bg-green-500 text-white p-2 rounded-md shadow-lg">
            {copySuccess}
          </div>
        )}
      </div>
    </>
  );
};

export default Manager;
