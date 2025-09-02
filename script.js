// Welcome message with random text
const welcomeBtn = document.getElementById('welcomeBtn');
welcomeBtn.addEventListener('click', () => {
    const messages = [
        "Hello! I'm Cristine Mariel Sabado. Nice to meet you! 👋",
        "Thanks for visiting my digital business card! 🌟",
        "Feel free to connect with me on social media! 💫",
        "Let's explore new opportunities together! 🚀"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    // Create a custom alert box
    const alertBox = document.createElement('div');
    alertBox.style.position = 'fixed';
    alertBox.style.top = '50%';
    alertBox.style.left = '50%';
    alertBox.style.transform = 'translate(-50%, -50%)';
    alertBox.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
    alertBox.style.color = 'white';
    alertBox.style.padding = '1.5rem 2rem';
    alertBox.style.borderRadius = '12px';
    alertBox.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.3)';
    alertBox.style.zIndex = '1000';
    alertBox.style.maxWidth = '90%';
    alertBox.style.width = 'auto';
    alertBox.style.textAlign = 'center';
    alertBox.style.backdropFilter = 'blur(10px)';
    alertBox.style.border = '1px solid rgba(255, 255, 255, 0.1)';
    alertBox.innerHTML = `
        <p style="margin: 0; font-size: 1.1rem; line-height: 1.6;">${randomMessage}</p>
    `;
    
    document.body.appendChild(alertBox);
    
    // Auto close after 3 seconds
    setTimeout(() => {
        if (document.body.contains(alertBox)) {
            document.body.removeChild(alertBox);
        }
    }, 3000);
});

// Avatar fallback with initials
const avatar = document.querySelector('.avatar');
avatar.addEventListener('error', () => {
    avatar.src = `data:image/svg+xml;utf8,${encodeURIComponent(`
        <svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
            <rect width='100%' height='100%' fill='#6C63FF' opacity='0.1'/>
            <text x='50%' y='50%' alignment-baseline='middle' text-anchor='middle' 
                  font-size='60' fill='#6C63FF' font-family='Poppins, sans-serif' 
                  font-weight='bold' dy='.3em'>CM</text>
        </svg>`)}`;
    // Add a class to indicate this is a fallback image
    avatar.classList.add('fallback-avatar');
});

// Color palette functionality
// Function to calculate a lighter version of a color
function lightenColor(color, percent) {
    // Convert hex to RGB
    let r = parseInt(color.substring(1, 3), 16);
    let g = parseInt(color.substring(3, 5), 16);
    let b = parseInt(color.substring(5, 7), 16);

    // Lighten the color
    r = Math.min(255, r + (255 - r) * percent);
    g = Math.min(255, g + (255 - g) * percent);
    b = Math.min(255, b + (255 - b) * percent);

    // Convert back to hex
    return `#${Math.round(r).toString(16).padStart(2, '0')}${Math.round(g).toString(16).padStart(2, '0')}${Math.round(b).toString(16).padStart(2, '0')}`;
}

function updateNameColor(color) {
    const nameElement = document.querySelector('.name');
    
    // Update the name color with gradient
    nameElement.style.background = `linear-gradient(90deg, ${color}, ${color}99)`;
    nameElement.style.webkitBackgroundClip = 'text';
    nameElement.style.backgroundClip = 'text';
    nameElement.style.webkitTextFillColor = 'transparent';
    
    // Update theme colors
    const root = document.documentElement;
    root.style.setProperty('--primary', color);
    
    // Create a lighter version of the color for accents
    const lightColor = lightenColor(color, 0.2);
    root.style.setProperty('--primary-light', lightColor);
    
    // Update the active state of the color palette
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(opt => {
        if (opt.getAttribute('data-color') === color) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });
    
    // Update the avatar border color
    const avatar = document.querySelector('.avatar');
    if (avatar) {
        avatar.style.borderColor = color;
    }
    
    // Add a small animation
    nameElement.style.transform = 'scale(1.05)';
    setTimeout(() => {
        nameElement.style.transform = 'scale(1)';
    }, 200);
}

// Set up color palette
const colorOptions = document.querySelectorAll('.color-option');

colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Remove active class from all options
        colorOptions.forEach(opt => opt.classList.remove('active'));
        
        // Add active class to clicked option
        option.classList.add('active');
        
        // Update name color
        const selectedColor = option.getAttribute('data-color');
        updateNameColor(selectedColor);
    });
});

// Create animated background shapes
function createBackgroundShapes() {
    const container = document.getElementById('background-elements');
    const colors = ['#6C63FF', '#FF6B6B', '#4ECDC4', '#FF9F43', '#9B59B6', '#2ecc71'];
    
    for (let i = 0; i < 8; i++) {
        const shape = document.createElement('div');
        shape.className = 'background-shape';
        
        // Random size between 100px and 300px
        const size = Math.random() * 200 + 100;
        
        // Random position
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        // Random color from the palette
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Apply styles
        Object.assign(shape.style, {
            width: `${size}px`,
            height: `${size}px`,
            left: `${posX}%`,
            top: `${posY}%`,
            background: color,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 20}s`
        });
        
        container.appendChild(shape);
    }
}

// Set default color (first option) as active on page load
document.addEventListener('DOMContentLoaded', () => {
    createBackgroundShapes();
    const defaultColor = document.querySelector('.color-option').getAttribute('data-color');
    updateNameColor(defaultColor);
    document.querySelector('.color-option').classList.add('active');
});

// Add a subtle animation to the card when page loads
document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    
    // Trigger the animation after a short delay
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
});