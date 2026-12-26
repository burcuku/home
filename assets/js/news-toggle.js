// Shows the most recent news items on the about page; each click on "Show more" reveals the next batch.
// The list stays fully visible when JavaScript is off.
(function () {
  const script = document.currentScript;
  const limit = parseInt(script.dataset.limit, 10);
  const heading = document.getElementById("news");
  if (!heading || !(limit > 0)) return;

  // HTML comments in the Markdown split the news into several lists; collect items up to the next heading.
  const items = [];
  let last = heading;
  for (let el = heading.nextElementSibling; el && !/^H[1-6]$/.test(el.tagName); el = el.nextElementSibling) {
    if (el.tagName === "UL") {
      items.push(...Array.from(el.children));
      last = el;
    }
  }
  if (items.length <= limit) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "news-toggle";
  let shown;

  function show(count) {
    shown = Math.min(count, items.length);
    items.forEach((item, i) => {
      item.hidden = i >= shown;
    });
    button.textContent = shown < items.length ? "Show more" : "Show less";
  }

  button.addEventListener("click", () => {
    if (shown < items.length) {
      show(shown + limit);
    } else {
      show(limit);
      // After collapsing, the reader would otherwise be left far below the list.
      button.scrollIntoView({ block: "center" });
    }
  });

  show(limit);
  last.after(button);
})();