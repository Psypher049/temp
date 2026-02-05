// Elements
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const openSidebar = document.getElementById('openSidebar');
const closeSidebar = document.getElementById('closeSidebar');
const chapterList = document.getElementById('chapterList');
const contentDiv = document.getElementById('content');
const toggleTheme = document.getElementById('toggleTheme');
const downloadBtn = document.getElementById('downloadPDF');
const tabBtns = document.querySelectorAll('.tabBtn');

let currentTab = 'full';

// Sidebar functionality
function openMenu() {
  sidebar.classList.remove('-translate-x-full');
  overlay.classList.remove('hidden');
}

function closeMenu() {
  sidebar.classList.add('-translate-x-full');
  overlay.classList.add('hidden');
}

openSidebar.onclick = openMenu;
closeSidebar.onclick = closeMenu;
overlay.onclick = closeMenu;

// Populate chapters
CONTENT.chapters.forEach(ch => {
  const li = document.createElement('li');
  li.className = "cursor-pointer hover:text-blue-500";
  li.textContent = ch;
  chapterList.appendChild(li);
});

// Render Notes
function renderNotes() {
  const data = currentTab === 'full' ? CONTENT.fullNotes : CONTENT.lastMinNotes;

  contentDiv.innerHTML = '';

  data.forEach(section => {
    const container = document.createElement('div');
    container.className = "space-y-4";

    const heading = document.createElement('h2');
    heading.className = "text-2xl font-bold";
    heading.textContent = section.heading;

    container.appendChild(heading);

    section.topics.forEach(topic => {
      const card = document.createElement('div');
      card.className = "bg-white dark:bg-gray-800 p-4 rounded-xl shadow";

      const title = document.createElement('h3');
      title.className = "font-semibold text-lg mb-2";
      title.textContent = topic.title;

      // Placeholder image
      const img = document.createElement('div');
      img.className = "w-full h-56 bg-gray-300 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3";
      img.innerText = "Image Placeholder";

      const ul = document.createElement('ul');
      ul.className = "list-disc ml-6 space-y-1";

      topic.notes.forEach(note => {
        const li = document.createElement('li');
        li.textContent = note;
        ul.appendChild(li);
      });

      card.append(title, img, ul);
      container.appendChild(card);
    });

    contentDiv.appendChild(container);
  });
}

renderNotes();

// Tabs
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('border-blue-500','border-b-2','font-semibold'));
    btn.classList.add('border-blue-500','border-b-2','font-semibold');
    currentTab = btn.dataset.tab;
    renderNotes();
  });
});

// Theme toggle with persistence
if(localStorage.getItem('theme') === 'dark') {
  document.documentElement.classList.add('dark');
}

toggleTheme.onclick = () => {
  document.documentElement.classList.toggle('dark');
  const mode = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('theme', mode);
};

// Download PDF
// Uses browser print → Save as PDF

downloadBtn.onclick = () => {
  window.print();
};
