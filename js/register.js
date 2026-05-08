let form = document.getElementById('registerForm');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    let username = document.getElementById('username').value.trim();
    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').value.trim();

    // alert(`Username: ${username}\nEmail: ${email}\nPassword: ${password}`);

    if (username.length < 6) {
        alert('Username must be at least 6 characters long');
        return;
    }else if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }else if (!email.includes('@')) {
        alert('Email must be valid');
        return;
    }else if (!password.match(/[A-Z]/)) {
        alert('Password must contain at least one uppercase letter');
        return;
    }else if (!password.match(/[0-9]/)) {
        alert('Password must contain at least one number');
        return;
    }else if (!password.match(/[@$!%*?&]/)) {
        alert('Password must contain at least one special character');
        return;
    }else {
        const newUser = {email, username, password};
        if (localStorage.getItem('users') === null) {
            localStorage.setItem('users', JSON.stringify([newUser]));
    }else {
            const users = JSON.parse(localStorage.getItem('users'));
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
        }
        alert('Registration successful! Please login to continue.');
        location.href = './login.html';
    }
});