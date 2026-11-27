const defaultSpots = [
  {
    id: 101,
    user: "nairobi_carspotter",
    location: "Waiyaki Way, Nairobi",
    mediaType: "image",
    mediaUrl: "https://unsplash.com",
    caption: "Spotted this Porsche 911 GT3 cruising past Westlands this morning! Sounded unreal.",
    likes: 84,
    liked: false,
    time: "2 HOURS AGO",
    comments: [
      { user: "kenya_revheads", text: "Saw it near Sarit Centre earlier!" },
      { user: "boosted_ke", text: "Cleanest spec in the city 🔥" }
    ]
  },
  {
    id: 102,
    user: "mombasa_road_spots",
    location: "Southern Bypass, Nairobi",
    mediaType: "image",
    mediaUrl: "https://unsplash.com",
    caption: "Caught a Ferrari 488 rolling shots on the bypass. Proper weekend vibes.",
    likes: 142,
    liked: false,
    time: "5 HOURS AGO",
    comments: [
      { user: "jdm_kenya", text: "That red pops so hard in the sun." }
    ]
  }
];

let spots = JSON.parse(localStorage.getItem("apexSpottedCars")) || defaultSpots;

function saveSpots() {
  try {
    localStorage.setItem("apexSpottedCars", JSON.stringify(spots));
  } catch (err) {
    alert("Video file is too large for browser storage. Try a shorter clip under 4MB.");
  }
}

function renderSpots() {
  const feed = document.getElementById("spotFeed");
  feed.innerHTML = "";

  spots.forEach((spot) => {
    const cleanUser = spot.user.replace(/^@/, "");
    const initial = cleanUser.charAt(0) || "C";

    const commentsHTML = spot.comments
      .map(
        (c) =>
          `<div class="comment-line"><strong>${escapeHTML(c.user.replace(/^@/, ""))}</strong>${escapeHTML(c.text)}</div>`
      )
      .join("");

    const mediaHTML =
      spot.mediaType === "video"
        ? `<video src="${spot.mediaUrl}" controls playsinline></video>`
        : `<img src="${spot.mediaUrl}" alt="Spotted car at ${escapeHTML(spot.location)}" />`;

    const article = document.createElement("article");
    article.className = "post-card";
    article.innerHTML = `
      <!-- Left Side: Large Photo or Video -->
      <div class="post-media-box" ondblclick="doubleTapLike(${spot.id}, this)">
        ${mediaHTML}
        <div class="like-burst">👍</div>
      </div>

      <!-- Right Side: User, Caption, Likes & Comments -->
      <div class="post-side-details">
        <div>
          <div class="post-header">
            <div class="avatar">${escapeHTML(initial)}</div>
            <div class="user-meta">
              <span class="username">${escapeHTML(cleanUser)}</span>
              <span class="location">${escapeHTML(spot.location)}</span>
            </div>
          </div>

          <div class="post-scroll-area">
            <div class="caption">
              <strong>${escapeHTML(cleanUser)}</strong>${escapeHTML(spot.caption)}
            </div>
            <div class="comments-list">${commentsHTML}</div>
          </div>
        </div>

        <div class="post-footer">
          <div class="post-actions">
            <button class="like-btn ${spot.liked ? "liked" : ""}" onclick="toggleSpotLike(${spot.id})" aria-label="Like">
              👍 <span style="font-size: 0.9rem; font-weight: 600;">${spot.liked ? "Liked" : "Like"}</span>
            </button>
            <button class="icon-btn" onclick="focusComment(${spot.id})" aria-label="Comment">
              💬
            </button>
          </div>

          <div class="post-meta-bar">
            <span class="likes-count">${spot.likes} ${spot.likes === 1 ? "like" : "likes"}</span>
            <span class="timestamp">${escapeHTML(spot.time)}</span>
          </div>

          <form class="add-comment-form" onsubmit="submitComment(event, ${spot.id})">
            <input type="text" id="comment-input-${spot.id}" placeholder="Add a comment..." required />
            <button type="submit" class="post-comment-btn">Post</button>
          </form>
        </div>
      </div>
    `;

    feed.appendChild(article);
  });
}

// Toggle Like Button
function toggleSpotLike(id) {
  const spot = spots.find((s) => s.id === id);
  if (!spot) return;
  spot.liked = !spot.liked;
  spot.likes += spot.liked ? 1 : -1;
  saveSpots();
  renderSpots();
}

// Double-Tap Media to Like
function doubleTapLike(id, container) {
  const spot = spots.find((s) => s.id === id);
  if (!spot) return;

  const burst = container.querySelector(".like-burst");
  burst.classList.add("show");
  setTimeout(() => burst.classList.remove("show"), 650);

  if (!spot.liked) {
    spot.liked = true;
    spot.likes += 1;
    saveSpots();
    setTimeout(renderSpots, 400);
  }
}

// Focus comment input when speech bubble is clicked
function focusComment(id) {
  const input = document.getElementById(`comment-input-${id}`);
  if (input) input.focus();
}

// Add Comment
function submitComment(event, id) {
  event.preventDefault();
  const input = document.getElementById(`comment-input-${id}`);
  const text = input.value.trim();
  if (!text) return;

  const spot = spots.find((s) => s.id === id);
  spot.comments.push({ user: "street_enthusiast", text });
  saveSpots();
  renderSpots();
}

// Modal Controls
function openSpotModal() {
  document.getElementById("spotModal").classList.add("open");
}

function closeSpotModal() {
  document.getElementById("spotModal").classList.remove("open");
  document.getElementById("spotForm").reset();
}

function closeModalOnBg(event) {
  if (event.target.id === "spotModal") closeSpotModal();
}

// Handle New Photo or Video Upload
document.getElementById("spotForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const user = document.getElementById("spotUser").value.trim();
  const location = document.getElementById("spotLocation").value.trim();
  const caption = document.getElementById("spotCaption").value.trim();
  const file = document.getElementById("spotMedia").files;

  if (!file) return;

  const isVideo = file.type.startsWith("video/");
  const reader = new FileReader();

  reader.onload = function (ev) {
    const newSpot = {
      id: Date.now(),
      user: user.replace(/^@/, ""),
      location,
      mediaType: isVideo ? "video" : "image",
      mediaUrl: ev.target.result,
      caption,
      likes: 0,
      liked: false,
      time: "JUST NOW",
      comments: []
    };

    spots.unshift(newSpot);
    saveSpots();
    renderSpots();
    closeSpotModal();
  };

  reader.readAsDataURL(file);
});

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

renderSpots();
