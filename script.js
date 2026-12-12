// 1. Personal content: edit these arrays to customize the gift.
const photos = [
    { file: 'photo1.jpg', caption: 'Little us, big memories.' },
    { file: 'photo2.jpg', caption: 'Our little world. 🐾' },
    { file: 'photo3.webp', caption: 'My forever person.' },
    { file: 'photo4.webp', caption: 'Partners in crime since forever.' },
    { file: 'photo5.webp', caption: 'My favourite kind of chaos.' }
];
const memories = [
    ['😭', 'My Little Crybaby', 'Crying over the silliest things is your special talent. Even the smallest problem deserves a full emotional episode!'],
    ['🤔', 'My Personal Question Bank', "Before doing literally anything, you need my opinion. At this point, I'm your unpaid personal advisor!"],
    ['👶', 'Forever a Baby', 'Sleeping while sucking your finger until 10th grade! You grew up, but your baby habits took their own sweet time.'],
    ['🤫', 'Our Secret Gossip Sessions', 'Whenever Amma scolded us, we immediately became best friends and started gossiping about her. Our secret alliance was unbeatable!'],
    ['🥹', 'My Emotional Queen', "A little sensitive, a little dramatic, and a heart full of emotions. But that's one of the things I love about you."]
];
const dreams = [
    'Go on a sisters-only trip.',
    'Buy something special for Amma and Appa with our first salaries.',
    'Go shopping with our own money.',
    'Have a late-night movie marathon.',
    'Stay close even after marriage.',
    'Grow old and still gossip together.',
    'Give our parents the life they deserve.',
    'Buy a car with our own hard-earned money.',
    'Go out on late-night food adventures.'
];
const letter = [
    'No matter what happens, I will always be there for you in every situation.',
    'You never have to face anything alone. Whatever life brings, you will always have me by your side.',
    "I want to see you happy, independent, confident and achieving everything you've ever dreamed of. I'll always be proud of you, not just for what you achieve, but for who you are.",
    'I hope we fulfil all our dreams together, make Amma and Appa proud, and give them the beautiful life they deserve.',
    'No matter how old we grow, how far apart we live, or how much our lives change, I hope our bond never changes.',
    'If I had a thousand lifetimes, I would choose you as my sister in every single one.',
    'Love you, Jo. Always and forever. ❤️'
];
// 2. DOM references and gift opening.
const $ = id => document.getElementById(id);
const modal = $('modal');
const content = $('panelContent');
const unwrap = $('unwrap');
unwrap.addEventListener('click', () => {
    unwrap.disabled = true;
    unwrap.classList.add('opening');
    celebrate();
    setTimeout(() => {
        $('welcome').hidden = true;
        $('surprises').hidden = false;
        $('dedication').focus();
    }, 650);
});
$('reset').addEventListener('click', () => {
    $('surprises').hidden = true;
    $('welcome').hidden = false;
    unwrap.classList.remove('opening');
    unwrap.disabled = false;
    unwrap.focus();
});
// 3. Popup navigation.
const panels = {
    photos: ['Our Memories 📸', () => gallery(0)],
    funny: ['Our Crazy Moments 😂', () => funny(0)],
    bucket: ['Our Future Bucket List 🌷', bucket],
    compare: ['From Little Us to Grown-up Us', compare],
    letter: ['To my Jo, ♡', showLetter]
};
document.querySelectorAll('[data-panel]').forEach(button => {
    button.addEventListener('click', () => {
        const [title, render] = panels[button.dataset.panel];
        $('panelTitle').textContent = title;
        content.replaceChildren();
        render();
        modal.showModal();
    });
});
$('close').addEventListener('click', () => modal.close());
// 4. Reusable element and navigation helpers.
function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
}
function navigation(index, total, render) {
    const nav = element('div', '', 'nav');
    const prev = element('button', '← Previous');
    const next = element('button', 'Next →');
    prev.onclick = () => render((index + total - 1) % total);
    next.onclick = () => render((index + 1) % total);
    nav.append(prev, element('span', `${index + 1} / ${total}`, 'counter'), next);
    return nav;
}
// 5. Photo gallery and funny memory cards.
function gallery(index) {
    const photo = photos[index];
    const frame = element('figure', '', 'polaroid');
    const image = element('img');
    image.src = 'media/' + photo.file;
    image.alt = photo.caption;
    frame.append(image, element('figcaption', photo.caption));
    content.replaceChildren(frame, navigation(index, photos.length, gallery));
}
function funny(index) {
    const [emoji, title, text] = memories[index];
    const card = element('article', '', 'memory');
    card.append(element('div', emoji, 'emoji'), element('h3', title), element('p', text));
    content.replaceChildren(card, navigation(index, memories.length, funny), element('p', 'My favourite headache, forever. ♡', 'note'));
}
// 6. Bucket list: saved locally in the current browser.
const storageKey = 'jo-bucket-list-v1';
let completed = [];
try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) completed = saved.filter(i => Number.isInteger(i) && i >= 0 && i < dreams.length);
    completed = [...new Set(completed)];
} catch (_) { /* Storage may be unavailable; keep progress for this session. */ }
function bucket() {
    const list = element('div', '', 'bucket');
    const progress = element('progress');
    progress.max = dreams.length;
    const status = element('p');
    const update = () => {
        progress.value = completed.length;
        status.textContent = `${completed.length} of ${dreams.length} dreams completed`;
    };
    dreams.forEach((dream, i) => {
        const label = element('label');
        const input = element('input');
        input.type = 'checkbox';
        input.checked = completed.includes(i);
        input.onchange = () => {
            completed = input.checked ? [...completed, i] : completed.filter(n => n !== i);
            try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch (_) { /* Session only. */ }
            update();
        };
        label.append(input, element('span', dream));
        list.append(label);
    });
    update();
    content.append(element('p', 'So many dreams, so many places, and a lifetime of memories yet to be made.'), list, progress, status, element('p', "No matter where life takes us, let's make these dreams come true together. ♡", 'note'));
}
// 7. Childhood vs now: accessible slider, uncropped images.
function compare() {
    const frame = element('div', '', 'comparison');
    const now = element('img');
    now.src = 'media/now.webp'; now.alt = 'Present day';
    const before = element('img', '', 'before');
    before.src = 'media/childhood.webp'; before.alt = 'Childhood';
    const divider = element('div', '', 'divider');
    frame.append(now, before, divider);
    const range = element('input');
    range.type = 'range'; range.id = 'compareRange'; range.min = 0; range.max = 100; range.value = 50;
    range.setAttribute('aria-label', 'Reveal childhood photograph');
    range.oninput = () => {
        before.style.clipPath = `inset(0 ${100 - Number(range.value)}% 0 0)`;
        divider.style.left = `${range.value}%`;
    };
    const labels = element('div', '', 'nav');
    labels.append(element('span', 'Now'), element('span', 'Childhood'));
    content.append(frame, range, labels, element('p', 'Drag the slider to travel through time.'), element('p', 'From sharing toys to sharing secrets, we grew up together. Everything changed, except our bond.'), element('p', 'Different ages. Different phases. Same us. ♡', 'note'));
}
// 8. Final letter.
function showLetter() {
    const paper = element('article', '', 'letter');
    letter.forEach(line => paper.append(element('p', line)));
    paper.append(element('strong', 'Made with love by Sriii ♡'));
    content.append(paper);
}
// 9. Decorative floating hearts and confetti (no external libraries).
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) {
    for (let i = 0; i < 18; i++) {
        const heart = element('span', '♡', 'heart');
        heart.style.left = `${(i * 37) % 100}%`;
        heart.style.fontSize = `${15 + i % 5 * 5}px`;
        heart.style.animationDuration = `${9 + i % 7}s`;
        heart.style.animationDelay = `${-i * 1.3}s`;
        $('hearts').append(heart);
    }
}
function celebrate() {
    if (reducedMotion.matches) return;
    const canvas = $('confetti');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = innerWidth; canvas.height = innerHeight;
    const colors = ['#d7759e', '#b59bde', '#efc56e', '#8cc8b2'];
    const pieces = Array.from({ length: 120 }, (_, i) => ({
        x: canvas.width / 2, y: canvas.height * .45,
        vx: (Math.random() - .5) * 15, vy: -Math.random() * 13 - 3,
        color: colors[i % colors.length], angle: Math.random() * 6
    }));
    const start = performance.now();
    function frame(time) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (time - start > 2300) return;
        pieces.forEach(p => {
            p.x += p.vx; p.y += p.vy; p.vy += .19; p.angle += .07;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
            ctx.fillStyle = p.color; ctx.fillRect(-3, -5, 6, 10); ctx.restore();
        });
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
}
