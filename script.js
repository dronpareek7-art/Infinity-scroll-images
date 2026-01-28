let wrapper = document.querySelector(".wrapper");
let intersection = document.querySelector(".intersection");
const spinner = document.querySelector(".wrapper i");

const show = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      images();
    }
  });
});

show.observe(intersection);

let page = 1;
let isloading = false;

let access_key = "pY9Ip40GYTkpjRpgSJ-kL69TUo28ZOkEsb7rAxoXQc0";

async function images() {
  if (isloading) return;
  isloading = true;
  spinner.style.display = "block";
  try {
    let response = await fetch(
      `https://api.unsplash.com/search/photos?query=mountains&page=${page}&per_page=20&client_id=${access_key}`,
    );
    let data = await response.json();
    console.log(data);
    displaydata(data);
    page++;
  } catch (error) {
    console.log(error);
  } finally {
    isloading = false;
    spinner.style.display = "none";
  }
}
images();

function displaydata(data) {
  data.results.forEach((item) => {
    let image = document.createElement("img");
    image.classList.add("image");
    image.src = item.urls.regular;
    image.loading = "lazy";
    wrapper.append(image);
  });
}

// window.addEventListener("scroll", () => {
//   if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
//     images();
//   }
// });
