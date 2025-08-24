import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './styles/LoginPage.css'; 
import SPC from './images/SPC.jpg';

function LogIn() {
  return (
  <div className='login-body'>
  <div class='login-container'>
    <form class="login-box">
      <img src={SPC}/>
      <p>Log In</p>

      <div class="input-group">
        <input type="email" id="email" required />
        <label htmlFor="email" class="labelline">Enter your email</label>
      </div>

      <div class="input-group">
        <input type="password" id="pwd" required />
        <label htmlFor="pwd" class="labelline">Enter your password</label>
      </div>

      <div class="show-pwd">
        <input 
          type="checkbox" 
          id="showPassword"
          onChange={(e) => {
            const pwdInput = document.getElementById('pwd');
            pwdInput.type = e.target.checked ? 'text' : 'password';
          }}
        />
        <label htmlFor="showPassword">Show Password</label>
      </div>

      <button>Log In</button>
    </form>
  </div>
  </div>

  );
}

export default LogIn;
