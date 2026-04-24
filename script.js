document.addEventListener('DOMContentLoaded', () => {
    const regForm = document.getElementById('registrationForm');
    const userTableBody = document.getElementById('userTableBody');

    // --- SHOW/HIDE PASSWORD ---
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
        });
    }

    // --- REGISTRATION LOGIC ---
    if (regForm) {
        regForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Custom Validation: Birthday (cannot be in the future)
            const birthdayInput = document.getElementById('birthday');
            const birthdayDate = new Date(birthdayInput.value);
            const today = new Date();
            
            if (birthdayDate > today) {
                birthdayInput.setCustomValidity('Birthday cannot be in the future.');
            } else {
                birthdayInput.setCustomValidity('');
            }

            if (!regForm.checkValidity()) {
                e.stopPropagation();
                regForm.classList.add('was-validated');
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnLoader = document.getElementById('btnLoader');

            // Button Loading State
            submitBtn.disabled = true;
            btnText.textContent = 'Processing...';
            btnLoader.classList.remove('d-none');

            // Capture Data
            const userData = {
                username: document.getElementById('username').value,
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                gender: document.getElementById('gender').value,
                birthday: birthdayInput.value,
                password: passwordInput.value, // In real app, never store plain text
                timestamp: new Date().toLocaleString()
            };

            try {
                // Step 4 & 5: AJAX POST Method (Using Fetch API)
                // Simulated endpoint using JSONPlaceholder
                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    body: JSON.stringify(userData),
                    headers: {
                        'Content-type': 'application/json; charset=UTF-8',
                    },
                });

                if (response.ok) {
                    const result = await response.json();
                    console.log('AJAX Success:', result);

                    // Step 6: Store in localStorage
                    let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];
                    users.push(userData);
                    localStorage.setItem('registeredUsers', JSON.stringify(users));

                    // Step 7: Redirect to new page
                    setTimeout(() => {
                        window.location.href = 'display.html';
                    }, 1000); // Small delay for UX
                } else {
                    throw new Error('Server returned an error');
                }
            } catch (error) {
                console.error('AJAX Error:', error);
                alert('Registration failed. Please try again.');

                // Reset Button
                submitBtn.disabled = false;
                btnText.textContent = 'Register Now';
                btnLoader.classList.add('d-none');
            }
        });
    }

    // --- DISPLAY LOGIC ---
    if (userTableBody) {
        // Step 8: Retrieve from localStorage
        const users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

        if (users.length === 0) {
            userTableBody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No users registered yet.</td></tr>';
        } else {
            // Step 9: Display in tabular format
            userTableBody.innerHTML = users.map((user, index) => `
                <tr class="animate-fade-in" style="animation-delay: ${index * 0.1}s">
                    <td><strong>${user.username || 'N/A'}</strong></td>
                    <td>${user.fullName}</td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                    <td>${user.birthday || 'N/A'}</td>
                    <td>${user.gender}</td>
                    <td><small class="text-muted">${user.timestamp}</small></td>
                </tr>
            `).join('');
        }
    }
});
