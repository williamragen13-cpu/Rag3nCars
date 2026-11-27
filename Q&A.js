 const STORAGE_KEY = "car_discussion_comments_v1";

    const commentForm = document.getElementById("commentForm");
    const authorInput = document.getElementById("authorInput");
    const commentInput = document.getElementById("commentInput");
    const commentsList = document.getElementById("commentsList");
    const commentsCount = document.getElementById("commentsCount");

    let comments = loadComments();

    function loadComments() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    }

    function saveComments() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    }

    function formatTime(timestamp) {
      return new Date(timestamp).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
      });
    }

    function renderComments() {
      commentsCount.textContent = `Comments (${comments.length})`;
      commentsList.innerHTML = "";

      if (comments.length === 0) {
        commentsList.innerHTML =
          '<p class="empty-message">No comments yet. Be the first to share your thoughts.</p>';
        return;
      }

      comments.forEach((comment) => {
        const card = document.createElement("article");
        card.className = "comment-card";

        const meta = document.createElement("div");
        meta.className = "comment-meta";

        const authorSpan = document.createElement("span");
        authorSpan.className = "comment-author";
        authorSpan.textContent = comment.author;

        const timeSpan = document.createElement("span");
        timeSpan.textContent = formatTime(comment.createdAt);

        meta.append(authorSpan, timeSpan);

        const bodyP = document.createElement("p");
        bodyP.className = "comment-body";
        bodyP.textContent = comment.text;

        const likeBtn = document.createElement("button");
        likeBtn.type = "button";
        likeBtn.className = `like-btn ${comment.liked ? "liked" : ""}`;
        likeBtn.innerHTML = `<span>♥</span> <span>Like</span> <span>(${comment.likes})</span>`;
        likeBtn.addEventListener("click", () => toggleLike(comment.id));

        card.append(meta, bodyP, likeBtn);
        commentsList.appendChild(card);
      });
    }

    function toggleLike(id) {
      comments = comments.map((item) => {
        if (item.id !== id) return item;
        const nextLiked = !item.liked;
        return {
          ...item,
          liked: nextLiked,
          likes: nextLiked ? item.likes + 1 : Math.max(0, item.likes - 1),
        };
      });
      saveComments();
      renderComments();
    }

    commentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = commentInput.value.trim();
      if (!text) return;

      const newComment = {
        id: Date.now().toString(),
        author: authorInput.value.trim() || "Anonymous Driver",
        text,
        likes: 0,
        liked: false,
        createdAt: Date.now(),
      };

      comments.unshift(newComment);
      saveComments();
      renderComments();

      commentInput.value = "";
    });

    renderComments();