// const number = document.getElementById("number");
// const likeBtn = document.getElementById("likeButton");
// const dislikeBtn = document.getElementById("dislikeButton");


// let defaultValue = +number.textContent;

// likeBtn.addEventListener("click", function (eve) {
//   // defaultValue = defaultValue + 1;
//   defaultValue++;
//   number.textContent = defaultValue;
// });

// dislikeBtn.addEventListener("click", function (eve) {
//   console.log("hello dislike cliek");
  
//   if (defaultValue > 0) {
//   defaultValue--;
//   number.textContent = defaultValue;
// } else {
//   defaultValue = 0;
//   number.textContent = defaultValue;
// }
// DomUpdate();
// });
// function DomUpdate() {
//   if (defaultValue === 0) {
//     number.textContent = "No Likes Yet";
//   } else {
//     number.textContent = defaultValue;
//   }
// }
// DomUpdate();


const number = document.getElementById("number");
const likeBtn = document.getElementById("likeButton");
const dislikeBtn = document.getElementById("dislikeButton");

let defaultValue = +number.textContent;
if (defaultValue === 0) {
  number.textContent = "No Like Yet";
}

likeBtn.addEventListener("click", function (eve) {
  defaultValue++;
  number.textContent = defaultValue;
 });

 dislikeBtn.addEventListener("click", function () {
  if (defaultValue > 1) {
    defaultValue--;
    number.textContent = defaultValue;
  } else {
    defaultValue = 0;
    number.textContent = "No Like Yet";
  }
});
