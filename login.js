const goToSignUp = document.getElementById('goToSignUp');
    const goToSignIn = document.getElementById('goToSignIn');
    const signinForm = document.getElementById('signinForm');
    const signupForm = document.getElementById('signupForm');

    goToSignUp.addEventListener('click', () => {
      signinForm.classList.remove('active');
      signupForm.classList.add('active');
    });

    goToSignIn.addEventListener('click', () => {
      signupForm.classList.remove('active');
      signinForm.classList.add('active');
    });

    // Helper function: Validate name (only alphabets and spaces)
    function isValidName(name) {
      return /^[A-Za-z\s]+$/.test(name);
    }

    // Sign Up form submit event
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value.trim();

      if (!isValidName(name)) {
        alert('Name should contain only alphabets and spaces.');
        return;
      }

      if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      if (password.length < 6) {
        alert('Password should be at least 6 characters long.');
        return;
      }

      // Save data to localStorage
      const user = {
        name,
        email,
        password
      };

      // We will save users as an array in localStorage (if multiple users sign up)
      let users = JSON.parse(localStorage.getItem('users')) || [];

      // Check if email already exists
      if (users.some(u => u.email === email)) {
        alert('Email already registered. Please sign in.');
        return;
      }

      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));

      alert('Registration successful! You can now sign in.');

      // Clear form and switch to Sign In
      signupForm.reset();
      signupForm.classList.remove('active');
      signinForm.classList.add('active');
    });

    // Sign In form submit event
    signinForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = document.getElementById('signinEmail').value.trim();
      const password = document.getElementById('signinPassword').value.trim();

      let users = JSON.parse(localStorage.getItem('users')) || [];

      // Find user with matching email and password
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        alert(`Welcome back, ${user.name}! You are signed in.`);
        // Here, a real app would redirect or show user dashboard
        // For demo, we just reset form
        signinForm.reset();
      } else {
        alert('Invalid email or password. Please try again.');
      }
    });

    // Email validation helper
    function validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email.toLowerCase());
    }
