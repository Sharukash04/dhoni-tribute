// Fade-in on scroll
const sections = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            sec.classList.add('show');
        }
    });
});

// Fan tribute form
document.getElementById('form').addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const msg = document.getElementById('msg').value;

    const div = document.createElement('div');
    div.innerHTML = `<b>${name}</b><p>${msg}</p><hr>`;
    document.getElementById('messages').prepend(div);

    e.target.reset();
});
