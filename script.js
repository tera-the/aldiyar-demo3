// Бургер меню
document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.querySelector('.burgerBtn');
    const burgerMenu = document.querySelector('.nav__mobile');
    const burgerLink = document.querySelectorAll('.nav__mobile-link');

    burgerBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        burgerMenu.classList.toggle('nav__mobile--active')
    })

    burgerLink.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.stopPropagation()
            burgerMenu.classList.remove('nav__mobile--active')
        })
    })


    document.addEventListener('click', (e) => {
        if (!burgerMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
            burgerMenu.classList.remove('nav__mobile--active');
        }
    });
})


function initSlider(containerSlider, gridSelector, leftArrowSelector, rightArrowSelector) {
    const container = document.querySelector(containerSlider);
    const grid = document.querySelector(gridSelector);
    const btnLeft = document.querySelector(leftArrowSelector);
    const btnRight = document.querySelector(rightArrowSelector);

    if (!grid || !container || !btnLeft || !btnRight) return;

    const originalItems = Array.from(grid.children);
    if (originalItems.length === 0) return;
    const firstOriginal = originalItems[0];

    originalItems.forEach(item => {
        const cloneBefore = item.cloneNode(true);
        const cloneAfter = item.cloneNode(true);

        grid.insertBefore(cloneBefore, firstOriginal);
        grid.appendChild(cloneAfter);
    });

    let currentIndex = originalItems.length;
    let isTransitioning = false;

    function slidesIntoView() {
        return window.innerWidth > 1024 ? 3 : 1;
    }

    function getGap() {
        return parseFloat(getComputedStyle(grid).columnGap || getComputedStyle(grid).gap) || 0;
    }

    function updateSlider(smooth = true) {
        const items = grid.children;
        const itemGap = getGap();
        const itemWidth = grid.children[currentIndex].getBoundingClientRect().width;

        if (smooth) {
            grid.style.transition = 'transform  .4s ease';
        } else {
            grid.style.transition = `none`
        }

        const moveDistance = currentIndex * (itemGap + itemWidth);
        grid.style.transform = `translateX(-${moveDistance}px)`;

        updateActive();
    }

    function updateActive() {
        const items = grid.children;
        const activeIndex = currentIndex + 1;
        const originalActiveIndex = originalItems.length + 1;
        const preLastIndex = items.length - 2;

        Array.from(items).forEach((item, index) => {
            const keepOriginal =
                activeIndex === preLastIndex && index === originalActiveIndex;

            if (index !== activeIndex && !keepOriginal) {
                item.classList.remove('review__item-center');
            }
        });

        items[activeIndex].classList.add('review__item-center');

        if (activeIndex === preLastIndex) {
            items[originalActiveIndex].classList.add('review__item-center');
        }

    }

    grid.addEventListener('transitionend', () => {
        isTransitioning = false;

        if (currentIndex < originalItems.length) {
            currentIndex += originalItems.length
            updateSlider(false);
        }

        if (currentIndex >= originalItems.length * 2) {
            currentIndex -= originalItems.length
            updateSlider(false);
        }

    })

    btnLeft.addEventListener('click', () => {
        if (isTransitioning) return;

        isTransitioning = true;
        currentIndex--
        updateSlider(true);

    })

    btnRight.addEventListener('click', () => {
        if (isTransitioning) return;

        isTransitioning = true;
        currentIndex++
        updateSlider(true);
    })

    setTimeout(() => { updateSlider(false) }, 50)
    window.addEventListener('resize', () => updateSlider(false))
    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(() => {
            window.dispatchEvent(new Event('resize'));
        }, 200);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSlider('.gallery__content', '.gallery__grid', '.gallery .slide-left', '.gallery .slide-right');
    initSlider('.review__content', '.review__grid', '.review .slide-left', '.review .slide-right');
});

document.addEventListener('DOMContentLoaded', () => {
    const okBtn = document.querySelector('.warning__modal-close');
    const warningModal = document.querySelector('.warning__modal');

    function closeModal() {
        warningModal.classList.remove('warning__modal-active')
    }

    okBtn.addEventListener('click', () => {
        warningModal.classList.remove('warning__modal-active')
    })

    warningModal.addEventListener('click', (event) => {
        if (event.target === warningModal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Enter') {
            closeModal();
        }
    })
})