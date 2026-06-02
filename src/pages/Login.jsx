import React from "react";

function Login() {
  return (
    <div id="login_page">
      <div id="login_header">
        <form autoComplete="on">
          <h1 id="lhead">Login</h1>
          <input
            type="text"
            id="username"
            placeholder="Email"
            name="username"
            required
            autoComplete="username"
          />
          <input
            type="password"
            id="password"
            placeholder="Password"
            name="password"
            required
            autoComplete="current-password"
          />
          <div id="exeptions">
            <div id="cbox">
              <label id="remember" htmlFor="remember_me">
                Remember me{" "}
              </label>
              <input type="checkbox" id="remember_me" />
            </div>
            <div id="forgot_password">
              <a href="/forgot-password">Forgot Password?</a>
            </div>

          </div>
          <button id="login_btn">Login</button>
        </form>
      </div>
      <div id="create_account">
        <a href="/register">Create Account</a>
      </div>
      <div className="google-signin">
        <button className="btn google-btn">
          <img
            src="../assets/google-icon.png"
            alt="Google Icon"
            className="google-icon"
          />
          Sign up with Google
        </button>
      </div>
    </div>
  );
}

export default Login;
