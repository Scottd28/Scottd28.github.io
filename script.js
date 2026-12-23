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
    title: 'Utah Independent Living Center',
    summary: 'A collaborative web development project building an accessible website that connects individuals with disabilities to services, resources, and community support.',
    repo: 'https://www.uilc.org/'
  },
  'bobs-math': {
    title: "Bob's Math Adventure",
    summary: 'An interactive educational platform featuring math games, classroom management, student assignments, and progress tracking.',
    repo: 'https://github.com/Scottd28/BobsMathAdventure'
  },
  chatroom: {
    title: 'ChatRoom',
    summary: 'A client-server messaging application exploring network programming, socket communication, and concurrent connections.',
    repo: 'https://github.com/Scottd28/ChatRoom'
  },
  newmoon: {
    title: 'NewMoon',
    summary: 'A compiler built with Java and ANTLR that translates a custom programming language directly into Java bytecode through an AST-based compilation pipeline.',
    repo: 'https://github.com/Scottd28/newmoon'
  },
  asteroids: {
    title: 'Asteroids',
    summary: 'A recreation of the classic arcade game featuring player-controlled spacecraft, asteroid destruction, and interactive gameplay.',
    repo: 'https://github.com/Scottd28/asteroids'
  },
  reversi: {
    title: 'Reversi',
    summary: 'A implementation of the strategy board game Reversi featuring turn-based gameplay and automated rule enforcement.',
    repo: 'https://github.com/Scottd28/reversiGame'
  },
  casting: {
    title: 'Academic Casting Database',
    summary: 'A theatrical casting application that organizes productions, actors, and characters while matching performers to roles based on their qualifications.',
    repo: 'https://github.com/Scottd28/AcademicCastingDB'
  },
  sceneready: {
    title: 'SceneReady [in progress]',
    summary: 'An AI-assisted script memorization application that helps actors rehearse lines through speech recognition, text-to-speech, and performance feedback. [IN PROGRESS]',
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
        <a href="${proj.repo}" target="_blank" rel="noopener noreferrer" class="modal-btn">View Further</a>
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
// =========================================================
// Remove paper backgrounds so Safari displays the page underneath.
// =========================================================
function removePaperBackground(img) {
  const whiteInk = img.classList.contains('ink-white');
  if (!img.complete || img.naturalWidth === 0) return;

  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const origAlpha = data[i + 3];
    // Preserve already-transparent pixels (e.g. projects.png, about me.png)
    if (origAlpha === 0) continue;

    if (!whiteInk) {
      // Convert white paper to alpha, including the white mixed into soft edges.
      // Keep the original contrast and remove the off-white screenshot noise.
      for (let channel = i; channel < i + 3; channel++) {
        data[channel] = (data[channel] - 127.5) * 1.15 + 127.5;
      }
      const white = Math.min(data[i], data[i + 1], data[i + 2]);
      const opacity = 255 - white;
      if (opacity > 0) {
        for (let channel = i; channel < i + 3; channel++) {
          data[channel] = (data[channel] - white) * 255 / opacity;
        }
      }
      data[i + 3] = origAlpha * opacity / 255;
      continue;
    }

    // Brightness of original pixel (0 = black ink, 255 = white paper)
    const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
    // Invert brightness into alpha AND respect the original alpha channel
    const inkAlpha = Math.max(0, Math.min(255, (255 - brightness) * 1.4));
    data[i] = 255;     // R
    data[i + 1] = 255; // G
    data[i + 2] = 255; // B
    data[i + 3] = (inkAlpha * origAlpha) / 255;
  }

  ctx.putImageData(imageData, 0, 0);
  img.src = canvas.toDataURL('image/png');
}

document.querySelectorAll('img.ink-white, .project-icon-box img').forEach((img) => {
  if (img.complete) {
    removePaperBackground(img);
  } else {
    img.addEventListener('load', () => removePaperBackground(img), { once: true });
  }
});
