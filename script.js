/* ===== PART 2: JAVASCRIPT FUNCTIONS - SCOPE, PARAMETERS & RETURN VALUES ===== */

// Global variables to demonstrate scope
let globalCounter = 0;
let isLoading = false;
let progressValue = 0;
let progressInterval;

/**
 * Function demonstrating local vs global scope
 * Shows how variables behave in different contexts
 */
function demonstrateScope() {
    // Local variable - only exists within this function
    let localMessage = "Local scope activated!";
    
    // Modify global variable
    globalCounter++;
    
    // Function parameter example
    const result = processMessage(localMessage, globalCounter);
    
    // Update DOM to show the result
    updateStatus('scopeStatus', result);
    
    console.log("Local message:", localMessage);
    console.log("Global counter:", globalCounter);
}

/**
 * Function with parameters and return value
 * @param {string} message - The message to process
 * @param {number} count - The count to include
 * @returns {string} - Formatted message with count
 */
function processMessage(message, count) {
    // Local variable within this function
    const timestamp = new Date().toLocaleTimeString();
    
    // Return a formatted string
    return `${message} (Count: ${count}, Time: ${timestamp})`;
}

/**
 * Function demonstrating mathematical calculations with parameters
 */
function calculateAndDisplay() {
    // Generate random numbers for calculation
    const num1 = generateRandomNumber(1, 100);
    const num2 = generateRandomNumber(1, 100);
    
    // Perform calculation using another function
    const result = performCalculation(num1, num2, 'multiply');
    
    // Display result
    const message = formatCalculationResult(num1, num2, result, 'multiply');
    updateStatus('scopeStatus', message);
}

/**
 * Function with parameters that returns a random number
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value  
 * @returns {number} - Random number between min and max
 */
function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Function with multiple parameters demonstrating different operations
 * @param {number} a - First number
 * @param {number} b - Second number
 * @param {string} operation - Operation to perform
 * @returns {number} - Result of the operation
 */
function performCalculation(a, b, operation) {
    switch(operation) {
        case 'add':
            return a + b;
        case 'multiply':
            return a * b;
        case 'subtract':
            return a - b;
        default:
            return a + b;
    }
}

/**
 * Helper function to format calculation results
 * @param {number} num1 - First number
 * @param {number} num2 - Second number
 * @param {number} result - Calculation result
 * @param {string} operation - Operation performed
 * @returns {string} - Formatted result string
 */
function formatCalculationResult(num1, num2, result, operation) {
    const operatorSymbol = operation === 'multiply' ? '×' : '+';
    return `Calculation: ${num1} ${operatorSymbol} ${num2} = ${result}`;
}

/* ===== PART 3: COMBINING CSS ANIMATIONS WITH JAVASCRIPT ===== */

/**
 * Function to update status display - demonstrates DOM manipulation
 * @param {string} elementId - ID of element to update
 * @param {string} message - Message to display
 */
function updateStatus(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        // Add pulse effect temporarily
        element.classList.add('pulse');
        setTimeout(() => {
            element.classList.remove('pulse');
        }, 2000);
    }
}

/**
 * Trigger slide animation by adding/removing CSS classes
 */
function triggerSlideAnimation() {
    const slideBox = document.getElementById('slideBox');
    
    // Remove class first to reset animation
    slideBox.classList.remove('slide-in');
    
    // Use setTimeout to ensure the class removal takes effect
    setTimeout(() => {
        slideBox.classList.add('slide-in');
    }, 100);
}

/**
 * Toggle modal visibility with CSS classes
 */
function toggleModal() {
    const modal = document.getElementById('modal');
    modal.classList.toggle('active');
}

/**
 * Flip card animation using CSS transforms
 */
function flipCard() {
    const flipCard = document.getElementById('flipCard');
    flipCard.classList.toggle('flipped');
}

/**
 * Toggle loading animation - demonstrates state management
 */
function toggleLoading() {
    const spinner = document.getElementById('spinner');
    const status = document.getElementById('loadingStatus');
    
    isLoading = !isLoading;
    
    if (isLoading) {
        spinner.classList.add('active');
        updateStatus('loadingStatus', 'Loading...');
        
        // Auto-stop loading after 3 seconds
        setTimeout(() => {
            if (isLoading) {
                toggleLoading();
            }
        }, 3000);
    } else {
        spinner.classList.remove('active');
        updateStatus('loadingStatus', 'Complete! ✅');
    }
}

/**
 * Start progress bar animation
 * Demonstrates setInterval and clearInterval usage
 */
function startProgress() {
    // Clear any existing interval
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    
    progressValue = 0;
    const progressBar = document.getElementById('progressBar');
    const progressStatus = document.getElementById('progressStatus');
    
    progressInterval = setInterval(() => {
        progressValue += 2;
        
        // Update progress bar width
        progressBar.style.width = progressValue + '%';
        progressStatus.textContent = `Progress: ${progressValue}%`;
        
        // Complete when reaching 100%
        if (progressValue >= 100) {
            clearInterval(progressInterval);
            progressStatus.textContent = 'Complete! 🎉';
            
            // Add pulse effect to show completion
            progressBar.classList.add('pulse');
            setTimeout(() => {
                progressBar.classList.remove('pulse');
            }, 2000);
        }
    }, 50);
}

/**
 * Reset progress bar to initial state
 */
function resetProgress() {
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    
    progressValue = 0;
    const progressBar = document.getElementById('progressBar');
    const progressStatus = document.getElementById('progressStatus');
    
    progressBar.style.width = '0%';
    progressStatus.textContent = 'Progress: 0%';
    progressBar.classList.remove('pulse');
}

/* ===== INITIALIZATION AND EVENT LISTENERS ===== */

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎬 Interactive Showcase Initialized!');
    console.log('This demonstrates:');
    console.log('- CSS3 Transitions and Animations');
    console.log('- JavaScript Functions with Parameters and Return Values');  
    console.log('- Variable Scope (Local vs Global)');
    console.log('- Dynamic CSS Class Manipulation');
    console.log('- DOM Manipulation and Event Handling');
    
    // Initialize status displays
    updateStatus('scopeStatus', 'Ready to demonstrate scope!');
    updateStatus('loadingStatus', 'Ready');
    updateStatus('progressStatus', 'Progress: 0%');
});

/**
 * Close modal when clicking outside of it
 */
document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) {
        toggleModal();
    }
});

// Example of function composition - using multiple functions together
function demonstrateComposition() {
    const randomNum = generateRandomNumber(10, 50);
    const doubled = performCalculation(randomNum, 2, 'multiply');
    const message = `Composed result: ${randomNum} doubled is ${doubled}`;
    return message;
}

/* ===== ADDITIONAL UTILITY FUNCTIONS ===== */

/**
 * Validate input parameters - demonstrates parameter validation
 * @param {any} value - Value to validate
 * @param {string} type - Expected type
 * @returns {boolean} - True if valid, false otherwise
 */
function validateInput(value, type) {
    switch(type) {
        case 'number':
            return typeof value === 'number' && !isNaN(value);
        case 'string':
            return typeof value === 'string' && value.length > 0;
        case 'element':
            return value instanceof Element;
        default:
            return false;
    }
}

/**
 * Animate element with custom properties
 * @param {HTMLElement} element - Element to animate
 * @param {Object} properties - CSS properties to animate
 * @param {number} duration - Animation duration in ms
 */
function animateElement(element, properties, duration = 300) {
    if (!validateInput(element, 'element')) {
        console.error('Invalid element provided to animateElement');
        return;
    }
    
    // Apply transition
    element.style.transition = `all ${duration}ms ease`;
    
    // Apply properties
    Object.keys(properties).forEach(property => {
        element.style[property] = properties[property];
    });
    
    // Remove transition after animation
    setTimeout(() => {
        element.style.transition = '';
    }, duration);
}