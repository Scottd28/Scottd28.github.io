// =========================================================
// EXACT ASSET MAP FOR assets/
// =========================================================
const ASSET_MAP = {
  background: 'assets/background.jpg',
  logo: 'assets/logo.jpeg',
  polaroid: 'assets/polaroid.png',
  frame: 'assets/frame.jpg',
  frame2: 'assets/ornament.png',
  home: 'assets/home.jpeg',
  projects: 'assets/projects.png',
  'about me': 'assets/about me.png',
  uilc: 'assets/uilc.jpg',
  bobs: 'assets/bob.png',
  chatroom: 'assets/chatroom.png',
  newmoon: 'assets/newmoon.png',
  asteroids: 'assets/asteroids.png',
  reversi: 'assets/reversi.png',
  academic: 'assets/acd.png',
  sceneready: 'assets/sceneReady.png',
  picture1: 'assets/picture1.jpg',
  picture2: 'assets/picture2.jpg',
  picture3: 'assets/pic3.jpg',
  resume: 'assets/ScottResumecopy.pdf'
};

document.querySelectorAll('[data-asset]').forEach((el) => {
  const key = el.getAttribute('data-asset');
  if (ASSET_MAP[key]) {
    el.src = ASSET_MAP[key];
  }
});

// =========================================================
// POLAROID INTERACTIVE FLIP
// =========================================================
const heroPolaroidFlip = document.getElementById('hero-polaroid-flip');
if (heroPolaroidFlip) {
  heroPolaroidFlip.addEventListener('click', () => {
    heroPolaroidFlip.classList.toggle('is-flipped');
  });

  heroPolaroidFlip.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      heroPolaroidFlip.classList.toggle('is-flipped');
    }
  });
}

// =========================================================
// PROJECT DATA & MODAL HANDLERS
// =========================================================
const PROJECTS = {
  uilc: {
    title: 'Utah Independence Living Center',
    summary: 'Add your description for Utah Independence Living Center here.',
    repo: 'https://github.com/wu-cmpt375-2026spring/uilc-website'
  },
  'bobs-math': {
    title: "Bob's Math Adventure",
    summary: "Add your description for Bob's Math Adventure here.",
    repo: 'https://github.com/Scottd28/BobsMathAdventure'
  },
  chatroom: {
    title: 'ChatRoom',
    summary: 'Add your description for ChatRoom here.',
    repo: 'https://github.com/Scottd28/ChatRoom'
  },
  newmoon: {
    title: 'NewMoon',
    summary: 'Add your description for NewMoon here.',
    repo: 'https://github.com/Scottd28/newmoon'
  },
  asteroids: {
    title: 'Asteroids',
    summary: 'Add your description for Asteroids here.',
    repo: 'https://github.com/Scottd28/asteroids'
  },
  reversi: {
    title: 'Reversi',
    summary: 'Add your description for Reversi here.',
    repo: 'https://github.com/Scottd28/reversiGame'
  },
  casting: {
    title: 'Academic Casting Database',
    summary: 'Add your description for Academic Casting Database here.',
    repo: 'https://github.com/Scottd28'
  },
  sceneready: {
    title: 'SceneReady [in progress]',
    summary: 'Add your description for SceneReady here.',
    repo: 'https://github.com/Scottd28/SceneReady'
  }
};

const backdrop = document.getElementById('modal-backdrop');
const modalCard = document.getElementById('modal-card');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openModal(html, { isPdf = false } = {}) {
  modalCard.classList.toggle('modal-pdf', isPdf);
  modalBody.innerHTML = html;
  backdrop.classList.remove('hidden');
}

function closeModal() {
  backdrop.classList.add('hidden');
  modalCard.classList.remove('modal-pdf');
  modalBody.innerHTML = '';
}

document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('click', () => {
    const proj = PROJECTS[card.dataset.project];
    if (!proj) return;
    openModal(`
      <h3>${proj.title}</h3>
      <p>${proj.summary}</p>
      <div class="modal-links">
        <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="modal-btn">View on GitHub</a>
      </div>
    `);
  });
});

document.getElementById('open-resume').addEventListener('click', (e) => {
  e.preventDefault();
  openModal(
    `<iframe
      src="${ASSET_MAP.resume}#toolbar=1&navpanes=0&view=FitH"
      title="Scott Ruiz Resume"
      class="resume-pdf-frame"
    ></iframe>
    <a class="resume-fallback-link" href="${ASSET_MAP.resume}" target="_blank" rel="noopener noreferrer">
      Open resume in a new tab
    </a>`,
    { isPdf: true }
  );
});

modalClose.addEventListener('click', closeModal);
backdrop.addEventListener('click', (e) => {
  if (e.target === backdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});