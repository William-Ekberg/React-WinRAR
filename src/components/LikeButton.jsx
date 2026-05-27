import { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      className={`like-button${liked ? " is-liked" : ""}`}
      type="button"
      aria-pressed={liked}
      onClick={() => setLiked(!liked)}
    >
      {liked ? "Liked" : "Like redesign"}
    </button>
  );
}

export default LikeButton;
