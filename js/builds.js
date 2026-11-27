const EMOJIS = ["🔥", "😍", "🚀", "🛠️", "💨"];

// Default sample builds with direct image URLs
const defaultBuilds = [
  {
    id: 1,
    author: "@DriftKing_KE",
    title: "1995 Mazda RX-7 FD3S",
    desc: "Single turbo conversion, Fortune Auto 500 coilovers, Work Meister S1 3P wheels, and custom V-mount intercooler setup.",
    images: [
      "https://unsplash.com",
      "https://unsplash.com",
      "https://unsplash.com"
    ],
    likes: 24,
    likedByMe: false,
    reactions: { "🔥": 12, "😍": 8, "🚀": 5, "🛠️": 3, "💨": 6 },
    myReactions: {},
    comments: [
      { user: "@JDM_Alex", text: "Cleanest FD fitment I've seen all year!" },
      { user: "@BoostedSam", text: "That single turbo spool must sound unreal." }
    ]
  },
  {
    id: 2,
    author: "@TrackDayTom",
    title: "2018 BMW M2 Competition",
    desc: "Apex EC-7 forged wheels, Akrapovic titanium exhaust, KW Clubsport suspension, and carbon aero package.",
    images: [
      "https://unsplash.com",
      "https://unsplash.com"
    ],
    likes: 18,
    likedByMe: false,
    reactions: { "🔥": 9, "😍": 4, "🚀": 7, "🛠️": 2, "💨": 3 },
    myReactions: {},
    comments: [
      { user: "@EuroSpec", text: "Proper track weapon." }
    ]
  }
];

let builds = JSON.parse(localStorage.getItem("apexGarageBuilds")) || defaultBuilds;
let currentGalleryImages = [];
let currentPhotoIndex = 0;

function saveBuilds() {
  localStorage.setItem("apexGarageBuilds", JSON.stringify(builds));
}

function renderFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  builds.forEach((build) => {
    const card = document.createElement("article");
    card.className = "build-card";

    // Build Emoji Buttons HTML
    const emojiButtons = EMOJIS.map((emoji) => {
      const count = build.reactions[emoji] || 0;
      const activeClass = build.myReactions[emoji] ? "active" : "";
      return `<button class="react-btn ${activeClass}" onclick="toggleEmoji(${build.id}, '${emoji}')">${emoji} <span>${count}</span></button>`;
    }).join("");

    // Build Comments HTML
    const commentsHTML = build.comments.length
      ? build.comments
          .map(
            (c) =>
              `<div class="comment-item"><strong>${escapeHTML(c.user)}:</strong>${escapeHTML(c.text)}</div>`
          )
          .join("")
      : `<div class="no-comments">No comments yet. Be the first to comment!</div>`;

    card.innerHTML = `
      <div class="image-wrapper" onclick="openGallery(${build.id})">
        <img src="${build.images}" alt="${escapeHTML(build.title)}" />
        <div class="photo-badge">📷 View All ${build.images.length} Photos</div>
      </div>

      <div class="build-details">
        <div>
          <div class="build-header">
            <div class="build-title">${escapeHTML(build.title)}</div>
            <div class="build-author">Posted by ${escapeHTML(build.author)}</div>
          </div>

          <p class="build-desc">${escapeHTML(build.desc)}</p>

          <div class="interactions">
            <button class="react-btn ${build.likedByMe ? "active" : ""}" onclick="toggleLike(${build.id})">
              ❤️ Like <span>${build.likes}</span>
            </button>
            ${emojiButtons}
          </div>
        </div>

        <div class="comments-section">
          <div class="comments-list">${commentsHTML}</div>
          <form class="comment-form" onsubmit="addComment(event, ${build.id})">
            <input type="text" placeholder="Add a comment about this build..." required />
            <button type="submit" class="btn">Post</button>
          </form>
        </div>
      </div>
    `;

    feed.appendChild(card);
  });
}

// Like Toggle
function toggleLike(id) {
  const build = builds.find((b) => b.id === id);
  if (!build) return;
  build.likedByMe = !build.likedByMe;
  build.likes += build.likedByMe ? 1 : -1;
  saveBuilds();
  renderFeed();
}

// Emoji Reaction Toggle
function toggleEmoji(id, emoji) {
  const build = builds.find((b) => b.id === id);
  if (!build) return;
  if (build.myReactions[emoji]) {
    build.reactions[emoji] = Math.max(0, (build.reactions[emoji] || 1) - 1);
    delete build.myReactions[emoji];
  } else {
    build.reactions[emoji] = (build.reactions[emoji] || 0) + 1;
    build.myReactions[emoji] = true;
  }
  saveBuilds();
  renderFeed();
}

// Add Comment
function addComment(event, id) {
  event.preventDefault();
  const input = event.target.querySelector("input");
  const text = input.value.trim();
  if (!text) return;

  const build = builds.find((b) => b.id === id);
  build.comments.push({ user: "@GuestEnthusiast", text });
  saveBuilds();
  renderFeed();
}

// Gallery Lightbox Controls
function openGallery(id) {
  const build = builds.find((b) => b.id === id);
  if (!build || !build.images.length) return;
  currentGalleryImages = build.images;
  currentPhotoIndex = 0;
  updateLightbox();
  document.getElementById("galleryModal").classList.add("open");
}

function updateLightbox() {
  document.getElementById("lightboxImg").src = currentGalleryImages[currentPhotoIndex];
  document.getElementById("photoCounter").textContent = `${currentPhotoIndex + 1} / ${currentGalleryImages.length}`;
}

function nextPhoto() {
  currentPhotoIndex = (currentPhotoIndex + 1) % currentGalleryImages.length;
  updateLightbox();
}

function prevPhoto() {
  currentPhotoIndex = (currentPhotoIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
  updateLightbox();
}

function closeGallery() {
  document.getElementById("galleryModal").classList.remove("open");
}

function closeGalleryOnBg(event) {
  if (event.target.id === "galleryModal") closeGallery();
}

// Post New Build Modal Controls
function openPostModal() {
  document.getElementById("postModal").classList.add("open");
}

function closePostModal() {
  document.getElementById("postModal").classList.remove("open");
  document.getElementById("buildForm").reset();
}

// Handle Form Submission & Image Reading
document.getElementById("buildForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const author = document.getElementById("authorInput").value.trim();
  const title = document.getElementById("titleInput").value.trim();
  const desc = document.getElementById("descInput").value.trim();
  const files = Array.from(document.getElementById("photosInput").files);

  if (!files.length) return;

  const imagePromises = files.map((file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (ev) => resolve(ev.target.result);
      reader.readAsDataURL(file);
    });
  });

  const base64Images = await Promise.all(imagePromises);

  const newBuild = {
    id: Date.now(),
    author: author.startsWith("@") ? author : `@${author}`,
    title,
    desc,
    images: base64Images,
    likes: 0,
    likedByMe: false,
    reactions: { "🔥": 0, "😍": 0, "🚀": 0, "🛠️": 0, "💨": 0 },
    myReactions: {},
    comments: []
  };

  builds.unshift(newBuild);
  saveBuilds();
  renderFeed();
  closePostModal();
});

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

// Keyboard navigation for gallery
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("galleryModal").classList.contains("open")) return;
  if (e.key === "ArrowRight") nextPhoto();
  if (e.key === "ArrowLeft") prevPhoto();
  if (e.key === "Escape") closeGallery();
});

renderFeed();
