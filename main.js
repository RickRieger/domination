// ===================================================================
// Part One: Querying DOM elements
// These functions change the page and don't return anything.
// ===================================================================

// 1. Strike through the first <li> in the Arguments list
function lineThrough() {
  const firstLi = document.querySelector('#arguments > li');
  firstLi.style.textDecoration = 'line-through';
}

// 2.
lineThrough();

// 3. Set the image with this id to show this url.
//    alt (optional, added in 2026) describes the picture for screen readers.
function setImg(id, url, alt = '') {
  const img = document.getElementById(id);
  img.src = url;
  img.alt = alt;
}

// 4. Three pictures of food (from Unsplash)
setImg(
  'image-1',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixid=MXwxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9vZHxlbnwwfHwwfA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  'A bowl of salad with avocado, chickpeas, cherry tomatoes and sweet potato'
);
setImg(
  'image-2',
  'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixid=MXwxMjA3fDB8MHxzZWFyY2h8N3x8Zm9vZHxlbnwwfHwwfA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  'Salmon fillet on spinach with diced cucumber, and a glass of red wine'
);
setImg(
  'image-3',
  'https://images.unsplash.com/photo-1466637574441-749b8f19452f?ixid=MXwxMjA3fDB8MHxzZWFyY2h8NDl8fGZvb2R8ZW58MHx8MHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60',
  'Cutting board with avocado, eggs, mushrooms, tomatoes and green onions'
);

// 5. Remove the last item from a list (the Arguments list unless another
//    list is passed in). The default parameter is used when no argument is given.
const removeLastLi = (list = document.querySelector('#arguments')) => {
  list.removeChild(list.lastElementChild);
};

// 6. Remove the last two
removeLastLi();
removeLastLi();

// 7. Set the font size of the element with this id
const fontSize = (id, size) => {
  document.getElementById(id).style.fontSize = size;
};

// 8.
fontSize('heading', '150px');

// ===================================================================
// Part Two: DOM elements as function parameters
// These take in an element and change it. Still no return values.
// ===================================================================

// 1. Add an element to the end of a list (the Arguments list by default)
const append = (domElement, parent = document.querySelector('#arguments')) => {
  parent.appendChild(domElement);
};

// 2. An image element with no src, so it shows up only in the dev tools
const emptyImage = document.createElement('img');
append(emptyImage);

// 3. Make an image 30 pixels high
function imgSize(img) {
  img.style.height = '30px';
}

// 4.
imgSize(document.getElementById('image-2'));

// 5. Hide an element. classList.add keeps any classes it already has;
//    style.css makes .invisible hidden.
function disappear(element) {
  element.classList.add('invisible');
}

// 6. Hide the first item in the numbered list
disappear(document.querySelector('ol > li'));

// ===================================================================
// Part Three: Creating DOM elements
// These make and return new elements without touching the page.
// ===================================================================

// 1. A new <li> with this text
function newText(text) {
  const newLi = document.createElement('li');
  newLi.innerText = text;
  return newLi;
}

// 2.
append(newText('My little toe hurts today'));

// 3. A new heading of this size ('3' makes an <h3>) with this text.
//    Only <h1> to <h6> exist, so any other size is an error (added in 2026).
function newHeader(headerSize, text) {
  const level = Number(headerSize);
  if (!Number.isInteger(level) || level < 1 || level > 6) {
    throw new RangeError(`Header size must be 1 to 6, not ${headerSize}`);
  }
  const header = document.createElement(`h${level}`);
  header.innerText = text;
  return header;
}

// 4.
append(newHeader(2, 'this is it'));
