function toggleMore() {

  const moreText = document.getElementById("moreText");

  const button = document.querySelector("button");

  if (moreText.style.display === "none") {

    moreText.style.display = "block";

    button.textContent = "Show Less";

  } else {

    moreText.style.display = "none";

    button.textContent = "Show More";

  }

}