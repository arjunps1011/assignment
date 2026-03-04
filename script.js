// Sticky Header

// In this code, the original header is selected from the HTML, and a new sticky header element is created using JavaScript. 
// The content of the original header is copied and placed inside the new sticky header element, making them identical. This 
// new sticky header is added to the webpage. A scroll event listener is added to detect when the user scrolls the webpage. The
//  code checks the current scroll position and compares it with the previous scroll position (lastScroll) to determine the direction
//   of the scroll. If the user scrolls beyond the first screen (first fold), and scrolls up, the sticky header is displayed for easy
//    access to the navigation menu. If the user scrolls down, the sticky header is hidden for more space for the content. The lastScroll
//     is updated each time for the next direction of the scroll.
let lastScroll = 0;
const header = document.querySelector('header');
const stickyHeader = document.createElement('div');
stickyHeader.className = 'sticky-header';
stickyHeader.innerHTML = header.innerHTML;
document.body.appendChild(stickyHeader);

window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    const firstFold = window.innerHeight;
    
    if (scroll > firstFold) {
        if (scroll > lastScroll) {
            stickyHeader.classList.remove('show');
        } else {
            stickyHeader.classList.add('show');
        }
    } else {
        stickyHeader.classList.remove('show');
    }
    lastScroll = scroll;
});