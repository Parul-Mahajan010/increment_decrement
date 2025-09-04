const count = document.querySelector('#counter');

function increment() {
  let val = parseInt(count.innerText);
  val += 1;
  count.innerText = val;
}
function decrement() {
  let val = parseInt(count.innerText);
  val -= 1;
  count.innerText = val;
}
