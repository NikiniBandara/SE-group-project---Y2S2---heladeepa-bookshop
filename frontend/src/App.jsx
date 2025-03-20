
import './App.css'

import RequestOTP from "./pages/ForgetPassowrd/RequestOTP.jsx";
import VerifyOTP from "./pages/ForgetPassowrd/VerifyOTP.jsx";
import ResetPassword from "./pages/ForgetPassowrd/ResetPassword.jsx";
import Success from "./pages/ForgetPassowrd/Success.jsx";
import ForgetPasswordFlow from "./pages/ForgetPassowrd/ForgetPasswordFlow.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";


function App() {

  return (
      <>
          <AppRoutes/>
      </>
  )
}

//export default App

/*........................................................................................*/

//toggle functionality
import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';
import './App.css';

function App() {
  const [isLoginVisible, setIsLoginVisible] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const toggleForm = () => {
    setIsLoginVisible(!isLoginVisible);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8081/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await response.json();
      if (response.ok) {
        alert('Registration successful!');
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (error) {
      alert('An error occurred during registration');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8081/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (response.ok) {
        alert('Login successful!');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      alert('An error occurred during login');
    }
  };

  return (
    <div className="form-structor">
      <Signup
        onToggle={toggleForm}
        onRegister={handleRegister}
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
      />
      <Login
        onToggle={toggleForm}
        onLogin={handleLogin}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
      />
    </div>
  );
}

export default App;

