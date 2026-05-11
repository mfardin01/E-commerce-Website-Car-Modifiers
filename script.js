 function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
  }

  function showLogin() {
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
  }

  function login() {
    alert('Login successful (demo)');
  }

  function signup() {
    alert('Signup successful (demo)');
  }
  