// Collapses the news list on the about page to its most recent items and adds a "show more" button.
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
  const older = items.slice(limit);
  if (older.length === 0) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "news-toggle";

  function setExpanded(expanded) {
    older.forEach((item) => {
      item.hidden = !expanded;
    });
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Show less" : "Show more";
  }

  button.addEventListener("click", () => {
    const expand = button.getAttribute("aria-expanded") !== "true";
    setExpanded(expand);
    // After collapsing, the reader would otherwise be left far below the list.
    if (!expand) button.scrollIntoView({ block: "center" });
  });

  setExpanded(false);
  last.after(button);
})();
