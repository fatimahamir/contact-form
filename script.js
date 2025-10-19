document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('contactForm');
            const successMessage = document.getElementById('success-message');
            const errorMessage = document.getElementById('error-message');

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            function showError(elementId, message) {
                const inputElement = document.getElementById(elementId);
                const errorElement = document.getElementById(elementId + 'Error');
                
                inputElement.classList.add('error-border'); 
                
                if (errorElement) {
                    errorElement.textContent = message;
                    errorElement.style.display = 'block';
                }
            }

            function clearError(elementId) {
                const inputElement = document.getElementById(elementId);
                const errorElement = document.getElementById(elementId + 'Error');
                
                inputElement.classList.remove('error-border');
                
                if (errorElement) {
                    errorElement.style.display = 'none';
                    errorElement.textContent = '';
                }
            }

            form.addEventListener('submit', function(event) {
                event.preventDefault();

                let isValid = true;
                
                successMessage.style.display = 'none';
                errorMessage.style.display = 'none';
                
                document.querySelectorAll('.error-border').forEach(el => el.classList.remove('error-border'));
                document.querySelectorAll('.error-text').forEach(el => el.style.display = 'none');
                document.getElementById('termsLabel').classList.remove('error-text');

                const firstName = document.getElementById('firstName');
                if (firstName.value.trim() === '') {
                    showError('firstName', 'पहला नाम ज़रूरी है। (First Name is required.)');
                    isValid = false;
                } else {
                    clearError('firstName');
                }

                const emailAddress = document.getElementById('emailAddress');
                if (emailAddress.value.trim() === '') {
                    showError('emailAddress', 'ईमेल पता आवश्यक है। (Email is required.)');
                    isValid = false;
                } else if (!emailRegex.test(emailAddress.value.trim())) {
                    showError('emailAddress', 'कृपया वैध ईमेल फॉर्मेट दर्ज करें। (Please enter a valid email format.)');
                    isValid = false;
                } else {
                    clearError('emailAddress');
                }

                const message = document.getElementById('message');
                if (message.value.trim() === '') {
                    showError('message', 'संदेश लिखना ज़रूरी है। (Message is required.)');
                    isValid = false;
                } else {
                    clearError('message');
                }
                
                const termsCheckbox = document.getElementById('terms');
                const termsLabel = document.getElementById('termsLabel');
                if (!termsCheckbox.checked) {
                    termsLabel.classList.add('error-text');
                    termsLabel.style.display = 'block'; 
                    isValid = false;
                } else {
                    termsLabel.classList.remove('error-text');
                    termsLabel.style.display = '';
                }


                if (isValid) {
                    
                    successMessage.style.display = 'block';
                    
                    form.reset();
                    
                    setTimeout(() => {
                        successMessage.style.display = 'none';
                    }, 5000);

                } else {
                    
                    errorMessage.style.display = 'block';
                    
                    const firstInvalid = document.querySelector('.error-border');
                    if (firstInvalid) {
                        firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }
            });
        });