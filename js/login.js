let form = document.getElementById('loginForm');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').value.trim();
    let password = document.getElementById('password').value.trim();

    // alert(`Email: ${email}\nPassword: ${password}`);

    if (localStorage.getItem('users') === null) {
        alert('No users found. Please register first.');
        location.href = './register.html';
    }else {
        const users = JSON.parse(localStorage.getItem('users'));
        const user = users.find(user => user.email === email && user.password === password);
        if (user) {
            alert('Login successful!');
            location.href = './index.html';
        } else {
            alert('Invalid email or password.');
        }
    }

});