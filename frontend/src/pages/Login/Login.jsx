import React from 'react';

function Login({ onToggle, onLogin, email, setEmail, password, setPassword }) {
  return (
    <div className={`login ${onToggle ? 'slide-up' : ''}`}>
      <div className="center">
        <h2 className="form-title" id="login" onClick={onToggle}>
          <span>or</span>Log in
        </h2>
        <div className="form-holder">
          <input
            type="email"
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="submit-btn" onClick={onLogin}>
          Log in
        </button>
      </div>
    </div>
  );
}

export default Login;