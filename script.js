
document.addEventListener('DOMContentLoaded', () => {

    // Search input ke caret icons
    const searchInputs = document.querySelectorAll('.search-box input');
    const caretIcons = document.querySelectorAll('.search-box .bi-caret-down-fill');

    searchInputs.forEach((input, index) => {
        input.addEventListener('input', () => {
            if (caretIcons[index]) {
                caretIcons[index].style.transform =
                    input.value.length > 0 ? 'rotate(-90deg)' : 'rotate(0deg)';
            }
        });
    });

    // Mobile menu toggle
    const menuBtn = document.querySelector('.bi-three-dots');
    const menuBox = document.getElementById('menu_bx');

    if (menuBtn && menuBox) {
        menuBtn.addEventListener('click', () => {
            menuBox.classList.toggle('ul_active');
        });

        // Menu link click karne par menu close
        menuBox.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuBox.classList.remove('ul_active');
            });
        });
    }

});
const navbar = document.querySelector('header nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});



const exploreBtn = document.querySelector('.search-box input[type="button"]');
const locationInput = document.querySelector('.search-box .card input[type="text"]');
const destinationCards = document.querySelectorAll('.travel-box .cards > .card');

if (exploreBtn && locationInput) {
    const resultMessage = document.createElement('p');
    resultMessage.className = 'search-result-message';
    document.querySelector('.travel-box').prepend(resultMessage);

    function searchDestination() {
        const searchValue = locationInput.value.trim().toLowerCase();
        let visibleCount = 0;

        destinationCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();

            if (searchValue === '' || cardText.includes(searchValue)) {
                card.style.display = '';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (searchValue === '') {
            resultMessage.textContent = 'Showing all destinations';
        } else if (visibleCount > 0) {
            resultMessage.textContent =
                `Showing results for "${locationInput.value.trim()}" — ${visibleCount} destination(s) found`;
        } else {
            resultMessage.textContent =
                `No destination found for "${locationInput.value.trim()}". Try India, Mumbai, USA, Russia or Spain.`;
        }

        document.querySelector('.travel-box').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }

    exploreBtn.addEventListener('click', searchDestination);

    locationInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            event.preventDefault();
            searchDestination();
        }
    });

    locationInput.addEventListener('input', () => {
        if (locationInput.value.trim() === '') {
            destinationCards.forEach(card => card.style.display = '');
            resultMessage.textContent = '';
        }
    });
}


const startSearchBtn = document.querySelector('.content .cont button');

if (startSearchBtn && locationInput) {
    startSearchBtn.addEventListener('click', () => {
        locationInput.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        setTimeout(() => {
            locationInput.focus();
        }, 400);
    });
}

