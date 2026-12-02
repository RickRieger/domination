# DOMination

### 🔗 Live site: **[rickrieger.github.io/domination](https://rickrieger.github.io/domination/)**

A **DOM functions** exercise from the **Code Immersives** bootcamp in New York City (**March 2021**). It was forked from the instructor's repo. The page starts as a deliberately plain "Ugly Webby" page. [`main.js`](main.js) writes small functions that change it, then calls each one, so every change you see on the live site is one of those calls. The instructor's original instructions are kept under [Original assignment](#original-assignment-from-the-instructor) below.

## What it practices

Earlier DOM exercises changed the page with loose lines of code. This one wraps each change in a **function**, in three styles that build on each other:

| Part | The function… | Example |
| --- | --- | --- |
| **1. Querying** | finds the element itself, from fixed values or simple strings like an `id` | `setImg('image-1', url)` |
| **2. Elements as parameters** | is **handed** an element and changes it, so it works on any element | `imgSize(document.getElementById('image-2'))` |
| **3. Creating elements** | builds a new element and **returns** it without touching the page; another function adds it | `append(newText('My little toe hurts today'))` |

Part 3 is the most useful pattern. `newText` and `newHeader` only build things, and `append` only places them, so each piece can be reused or tested on its own:

```js
function newHeader(headerSize, text) {
  const header = document.createElement(`h${headerSize}`);   // '2' makes an <h2>
  header.innerText = text;
  return header;                                            // nothing on the page changes yet
}

append(newHeader(2, 'this is it'));                         // now it's added to the list
```

What happens on the page, top to bottom:

- **Image Area:** three food photos from Unsplash. The middle one is shrunk to 30 pixels high by `imgSize`.
- **Lorem heading:** set to 150px by `fontSize('heading', '150px')`.
- **Arguments list:** the first item is struck through. The last two are removed. Then an empty `<img>`, a new `<li>` and an `<h2>` are appended to it.
- **Numbered list:** the first item is hidden with the `invisible` class. Its space stays, because the class uses `visibility: hidden`, not `display: none`.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-02

My first "finished" commit did every step. Three days later, a second "finished" commit renamed things, switched several functions to **arrow functions with default parameters**, and kept the old versions as comments. I also fixed a typo in the instructor's README (`<ul` → `<ul>`); that 2021 fix is kept below. One step had a real bug.

**1. `disappear` erased the element's other classes**

*Why:* the task says "gives it the class `invisible`." `className = "invisible"` **replaces** the element's whole class list. The item I used it on, "Thing 1.", had the class `numbered-item`, and that was lost. `classList.add` adds a class and keeps the others.

```js
element.className = "invisible";        // before: class="invisible"
element.classList.add('invisible');     // after:  class="numbered-item invisible"
```

**2. Tidied `main.js`**

*Why:* each function had one or two older versions left in comments, and the indentation varied. I removed the old versions and gave each step a short comment. I kept my arrow functions and their default parameters, but made two changes:

- They now use the Arguments list's id (`#arguments`) instead of "the first `<ul>` on the page", which only worked because it happened to be the only one.
- `fontSize`'s parameter was called `numInPx` but held a string like `'150px'`, so it's now `size`.

I loaded the page with the old and new code and compared the results: identical.

Before:

```js
// function removeLastLi(){
// const ul = document.querySelector('ul');
// ul.removeChild(ul.lastElementChild);
// }

const removeLastLi = (ul = document.querySelector('ul')) =>
ul.removeChild(ul.lastElementChild);
```

After:

```js
const removeLastLi = (list = document.querySelector('#arguments')) => {
  list.removeChild(list.lastElementChild);
};
```

**3. Alt text, and a check on header sizes**

*Why:* the three photos had no **alt text** for screen readers. `setImg` now takes an optional third parameter, `alt`, so the existing two-argument calls still work. Also, only `<h1>` to `<h6>` exist, but `newHeader(7, 'hi')` happily made an `<h7>`, which browsers treat as an unknown element. It now throws a `RangeError` for any size outside 1–6.

```js
setImg('image-1', url, 'A bowl of salad with avocado, chickpeas, cherry tomatoes and sweet potato');
```

**4. The page fits on phones**

*Why:* the page had no `viewport` tag, so phones drew it as a tiny desktop page. With one added, four things were wider than a phone: the 800px photos, the 275px "Image Area" heading, my 150px lorem heading (the word "lorem" alone was about 430px wide), and the instructor's 300px textarea squeezed into a 190px form. A separate block at the end of `style.css`, labeled as 2026, keeps each of them on screen. On wide screens the page looks as before. I checked at 375px wide: no sideways scroll.

**5. Updated the live site and added this README**

*Why:* the page was already on GitHub Pages, so the live site now shows these changes. I checked in a browser that every step still takes effect.

---

## Original assignment (from the instructor)

### DOMination

In this assignment, we'll be writing a list of functions that affect the DOM in various ways.

### Tasks

##### Part One - Querying DOM Elements

These functions won't `return` anything, just make changes to the current DOM.

1. Write a function that puts a line through the text of the first `<li>` in the unordered "Arguments" list (`<ul>`). Since this function always does the same thing, it requires no parameters!
2. Now call it! The first list item (`<li>`) should get what's known as a "strikethrough" style.
3. Write a function that takes in a string representing an DOM element's `id` and a string representing a url. The function should set the image with that `id` to have that url as its image source.
4. Now use that function to set the three images in the Image Area section to show three images of your choice. You'll need three separate calls to your function!
5. This next function also doesn't require any parameters: write a function that always removes the last `<li>` from the Arguments `<ul>`  (try looking up "last child" and the `.remove` method). This is a bit tricky, but doable!
6. Now use it to remove the last two items from that list. You'll need to call it twice!
7. Write a function that takes in two strings, one representing a font size and one representing an id, and sets the thing with that id to have that size for its text.
8. Try using it to change the size of any text on the page.

##### Part Two - DOM Elements as Function Parameters

These functions will take in a DOM element, complete with all the properties and sub-properties that come with it. They then manipulate that element according to the specifications below. They still don't `return` anything.

Whether you create them with `document.createElement` or query an already-existing element with `document.querySelector`, these particular functions will be working with elements. **While testing each of these, you'll need to pass them a DOM element.** Keep in mind as you write the function that its parameter WILL be an element, and when you go to use/test each one, be sure you're passing what that function expects: a DOM Element!

Okay, here are those challenges:

1. Write a function that takes in a DOM element and appends it to the Arguments `<ul>`.
2. Let's use it! Create an image element and pass it into your function. (Note that a `<ul>` doesn't HAVE to have an `<li>` as its only children! Though ideally it should...) You'll know you've succeeded when the image shows up at the end of the Arguments list. Note that the image doesn't HAVE to have a `src` attribute... though it does if you want to see an actual IMAGE; otherwise the way to check would be to use your dev tools to check the DOM and see if the `img` tag got appended.
3. Write a function that takes in an image element and makes its height 30 pixels.
4. Let's use it. Query and then pass in to the function one of the images in the Image Area. It should become a small 30-pixel image.
5. Write a function that takes in an element and gives it the class `invisible`.
6. Now query an element on the page and pass it into that function. You should see it disappear! (Feel free to check the CSS file to see how this class works.)

##### Part Three - Creating DOM Elements

These functions will all take in parameters and use them to make and return new DOM elements. They don't do _anything_ to the DOM. So to test them, we'll have to use our earlier functions.

1. Write a function that takes in text and returns a new `<li>` with that text as its `innerText`.
2. Test it by calling it with some text, placing the return value in a variable, and passing it to your append function from Step 1 of Part 2.
3. Write a function that takes in two strings, one representing a header size and one some text, and returns a new header of that size (e.g., a '3' for the first parameter should result in an `<h3>`) with that text in it.
4. Test it by calling it with a header size and some text, placing the return value in a variable, and passing it to your append function from Step 1 of Part 2.
