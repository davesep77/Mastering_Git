document.addEventListener('DOMContentLoaded', () => {
    // 1. Handle the "click me" button
    // The query selector targets the first button on the page
    const clickMeBtn = document.querySelector('button');
    
    // Make sure we have the correct button before adding the listener
    if (clickMeBtn && clickMeBtn.textContent.trim().toLowerCase() === 'click me') {
        clickMeBtn.addEventListener('click', () => {
            alert('Hello! You clicked the button.');
        });
    }

    // 2. Handle the Form Submission
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', (event) => {
            // Prevent the default form submission (which reloads the page)
            event.preventDefault();

            // Retrieve the input values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const message = document.getElementById('message').value;

            // Simple validation check
            if (!name || !email || !password) {
                alert('Please fill in all required fields (Name, Email, Password).');
                return;
            }

            // Grouping logs in the console
            console.log('--- Form Submitted ---');
            console.log(`Name: ${name}`);
            console.log(`Email: ${email}`);
            console.log(`Message: ${message}`);

            // Display success message
            alert(`Thank you, ${name}! Your form has been successfully submitted.`);

            // Reset the form fields back to empty
            form.reset();
        });
    }
});
