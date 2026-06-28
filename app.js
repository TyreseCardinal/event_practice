const user = {
  name: "Colt",
  is_premium: true,
  bio: "lorem ipsum doher me fuego",
  profile_image_url: "./assets/watchdogs.jfif",
  friends: ["John", "Tyrese", "Rene"],
};

const user_profile = document.getElementById("user_profile");

user_profile.innerHTML = `
  <img id="user_profile_picture" src="${user.profile_image_url}"></img>
  <h2>${user.name}</h2>
  <p>${user.bio}</p>
  `;

if (user.is_premium === true) {
  user_profile.innerHTML += `
    <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <polyline points="20 6 9 17 4 12"></polyline>
</svg>

  `;
}

const user_profile_picture = document.getElementById("user_profile_picture");

user_profile_picture.addEventListener("click", () => {
  user_profile_picture.style.transform = "rotate(180deg)";
});

user_profile_picture.addEventListener("dblclick", () => {
  user_profile_picture.style.transform = "rotate(0deg)";
});

const load_friends_button = document.getElementById("user_load_friends");
const user_friends_container = document.getElementById(
  "user_friends_container",
);

load_friends_button.addEventListener("click", () => {
  insertFriendTags();
  load_friends_button.style.display = "none";
});

function insertFriendTags() {
  user_friends_container.innerHTML = "";

  user.friends.forEach((friend) => {
    user_friends_container.insertAdjacentHTML("beforeend", `<p>${friend}</p>`);
  });
}
