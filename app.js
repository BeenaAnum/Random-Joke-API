// function getUser() {
//     fetch("https://api.chucknorris.io/jokes/random")
//     .then(res => res.json())
//     .then(data => {
//         // data.value contains the joke
//         document.getElementById("jock").innerText = data.value;
//     })
//     .catch(error => {
//         console.error("Error fetching data:", error);
//     });
// }
function getUser() {
  document.getElementById("loader").style.display = "block";
  document.getElementById("jock").innerText = "";

  fetch("https://api.chucknorris.io/jokes/random")
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("loader").style.display = "none";

      document.getElementById("jock").innerText = data.value;
      document.getElementById("jokeIcon").src =
        data.icon_url ||
        "https://assets.chucknorris.host/img/avatar/chuck-norris.png";

      document.getElementById(
        "tweetBtn"
      ).href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        data.value
      )}`;
    })
    .catch((error) => {
      document.getElementById("loader").style.display = "none";
      console.error("Error fetching data:", error);
      document.getElementById("jock").innerText =
        "⚠️ Failed to load joke. Try again!";
    });
}

// Copy joke to clipboard
function copyJoke() {
  const joke = document.getElementById("jock").innerText;
  if (joke) {
    navigator.clipboard.writeText(joke);
    alert("✅ Joke copied to clipboard!");
  } else {
    alert("⚠️ No joke to copy yet!");
  }
}
