const reviewDisplaySection = document.getElementById("app");

// Get all reviews from API + display + fetch get req
async function fetchReview() {
  const res = await fetch("https://guestbook-server-p7zu.onrender.com"); //("http://localhost:8080/review");
  const review = await res.json();
  createReview(review);
}

function createReview(reviewArray) {
  reviewDisplaySection.innerHTML = ""; // clear, no double
  reviewArray.forEach((singleReview) => {
    const div = document.createElement("div");

    console.log(reviewArray);
    const authorElement = document.createElement("p");
    const messageElement = document.createElement("p");

    authorElement.innerText = singleReview.name;
    messageElement.innerText = singleReview.message;

    div.setAttribute("class", "review-container");
    div.append(authorElement, messageElement);
    reviewDisplaySection.append(div);
  });
}

fetchReview();

// create form for new reviews
const form = document.getElementById("form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const userReview = Object.fromEntries(data);
  console.log(userReview);

  //post
  const response = await fetch("https://guestbook-server-p7zu.onrender.com", {
    headers: { "Content-Type": "application/json" },
    method: "POST",
    body: JSON.stringify(userReview),
  });
  if (response.ok) {
    fetchReview(); // reload list after insert
    form.reset(); //  clear form after submit
  } else {
    alert("There was an error submitting your review.");
  }
});
