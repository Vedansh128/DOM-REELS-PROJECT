const reels = [
    {
        username: "random_ArtGuy",
        likeCount: 14820,
        isLiked: false,
        commentCount: 423,
        shareCount: 92,
        isFollowed: false,
        caption: "Earth is an Art🌍✨",
        video: "./4.mp4",
        userprofile: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf"
    },
    {
        username: "LivewithVedansh",
        likeCount: 9820,
        isLiked: false,
        commentCount: 184,
        shareCount: 41,
        isFollowed: false,
        caption: "Life is simply beautiful",
        video: "./5.mp4",
        userprofile: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79"
    },
     {
        username: "SimplyYoung",
        likeCount: 8000,
        isLiked: false,
        commentCount: 226,
        shareCount: 96,
        isFollowed: false,
        caption: "This time will never come again⌛🙌🏻",
        video: "./6.mp4",
        userprofile: "https://images.unsplash.com/photo-1483726234545-481d6e880fc6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        username: "balaji_kachori_wale",
        likeCount: 22150,
        isLiked: false,
        commentCount: 612,
        shareCount: 138,
        isFollowed: false,
        caption: "Oyeee topee😭🔥",
        video: "./1.mp4",
        userprofile: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126"
    },
    {
        username: "InspiringMillions",
        likeCount: 27893,
        isLiked: false,
        commentCount: 902,
        shareCount: 198,
        isFollowed: false,
        caption: "Do it for him 💪🔥",
        video: "./2.mp4",
        userprofile: "https://images.unsplash.com/photo-1596392927852-2a18c336fb78?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        username: "ExploringBharat",
        likeCount: 2369,
        isLiked: false,
        commentCount: 683,
        shareCount: 122,
        isFollowed: false,
        caption: "The Beauty of Kashmir❤️",
        video: "./3.mp4",
        userprofile: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

let sum = "";

reels.forEach((elem) => {
    sum += `
    <div class="reel">
        <video loop muted playsinline src="${elem.video}"></video>

        <div class="sound">
      <i class="ri-volume-mute-fill"></i>
        </div>


        <i class="ri-heart-3-fill big-heart"></i>

        <div class="bottom">
            <div class="user">
                <img src="${elem.userprofile}">
                <h4>${elem.username}</h4>
                <button>${elem.isFollowed ? "Following" : "Follow"}</button>
            </div>
            <h3>${elem.caption}</h3>
        </div>

        <div class="right">
            <div class="like">
                <h4 class="like-icon icon">
                    ${elem.isLiked ? '<i class="love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}
                </h4>
                <h6>${elem.likeCount}</h6>
            </div>

            <div class="comment">
                <h4 class="icon"><i class="ri-chat-3-line"></i></h4>
                <h6>${elem.commentCount}</h6>
            </div>

            <div class="share">
                <h4 class="icon"><i class="ri-share-forward-line"></i></h4>
                <h6>${elem.shareCount}</h6>
            </div>
        </div>
    </div>
    `;
});

document.querySelector(".all-reels").innerHTML = sum;


document.querySelectorAll(".like").forEach((likeDiv, index) => {
    likeDiv.addEventListener("click", () => {
        if (!reels[index].isLiked) {
            reels[index].isLiked = true;
            reels[index].likeCount++;

            likeDiv.querySelector("h6").innerText = reels[index].likeCount;
            likeDiv.querySelector(".like-icon").innerHTML =
                '<i class="love ri-heart-3-fill"></i>';
        }
    });
});


document.querySelectorAll(".user button").forEach((btn, index) => {
    btn.addEventListener("click", () => {
        reels[index].isFollowed = !reels[index].isFollowed;
        btn.innerText = reels[index].isFollowed ? "Following" : "Follow";
    });
});


document.querySelectorAll(".reel").forEach((reel, index) => {
    let lastTap = 0;
    const heart = reel.querySelector(".big-heart");

    reel.addEventListener("click", () => {
        let now = new Date().getTime();
        if (now - lastTap < 300) {
            heart.style.transform = "translate(-50%,-50%) scale(1)";
            heart.style.opacity = "1";

            setTimeout(() => {
                heart.style.transform = "translate(-50%,-50%) scale(0)";
                heart.style.opacity = "0";
            }, 600);

            if (!reels[index].isLiked) {
                reels[index].isLiked = true;
                reels[index].likeCount++;
                reel.querySelector(".like h6").innerText = reels[index].likeCount;
                reel.querySelector(".like-icon").innerHTML =
                    '<i class="love ri-heart-3-fill"></i>';
            }
        }
        lastTap = now;
    });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      const video = entry.target.querySelector("video");

      if (entry.isIntersecting) {
        video.play();
      } else {
        video.pause();
        video.muted = true;
        entry.target.querySelector(".sound i").className =
          "ri-volume-mute-fill";
      }
    });
  },
  { threshold: 0.7 }
);

document.querySelectorAll(".reel").forEach(reel => {
  observer.observe(reel);
});

document.querySelectorAll(".reel").forEach((reel) => {
    const video = reel.querySelector("video");
    const soundIcon = reel.querySelector(".sound i");

    reel.addEventListener("click", () => {
        if (video.muted) {
            document.querySelectorAll("video").forEach(vid => {
                if (vid !== video) vid.muted = true;
            });

            video.muted = false;
            soundIcon.className = "ri-volume-up-fill";
        }
    });
});



