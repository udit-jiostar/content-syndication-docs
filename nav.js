// The left menu for every page. To add a chapter, add it to this list.
// A chapter without "file" shows as not written yet.
{
const chapters = [
  { title: "Course home", file: "index.html" },
  { title: "1. Content syndication", file: "content-syndication.html", sections: [
    ["what", "What it is"],
    ["where", "Where it is used"],
    ["jiohotstar", "JioHotstar abroad"],
    ["rights", "Rights"],
    ["package", "What gets sent"],
    ["journey", "Contract to screen"],
    ["words", "Glossary"],
    ["check", "Check yourself"],
    ["sources", "Sources"]] },
  { title: "2. Kafka from zero", file: "kafka.html", sections: [
    ["problem", "The problem"],
    ["picture", "The basic picture"],
    ["message", "Inside a message"],
    ["try", "Try it"],
    ["groups", "Consumer groups"],
    ["partitions", "Partitions and keys"],
    ["problems", "When things go wrong"],
    ["ours", "In our system"],
    ["hands-on", "Run it yourself"],
    ["words", "Words"],
    ["check", "Check yourself"],
    ["sources", "Sources"]] },
  { title: "3. Other tools you’ll meet", file: "tools.html", sections: [
    ["map", "How they fit together"],
    ["database", "The database"],
    ["xml", "XML"],
    ["s3", "S3"],
    ["hands-on", "Try XML yourself"],
    ["later", "Ignore for now"],
    ["check", "Check yourself"],
    ["sources", "Sources"]] },
  { title: "4. How the system works", file: "repo.html", sections: [
    ["problem", "The problem"],
    ["picture", "The big picture"],
    ["jobs", "Four jobs"],
    ["follow", "Follow one fix"],
    ["listen", "Job 1: Listen"],
    ["remember", "Job 2: Remember"],
    ["translate", "Job 3: Translate"],
    ["merge", "Job 4: Merge"],
    ["why", "Why it is built so"],
    ["check", "Check yourself"],
    ["next-up", "The code"]] },
  { title: "5. The system’s parts", file: "architecture.html", sections: [
    ["diagram", "The diagram"],
    ["steps", "The journey in words"],
    ["inside", "One program, four parts"],
    ["storage", "Where things are kept"],
    ["doors", "Doors for people"],
    ["extras", "Left out"],
    ["check", "Check yourself"]] },
  { title: "Internal links", file: "index.html#links" }
];
// GitHub Pages also serves pages without ".html"
const here = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") + ".html";
const side = document.getElementById("side");
side.innerHTML = `<div class="top"><a class="brand" href="index.html">Content syndication course</a>
<button type="button" id="menu" aria-expanded="false" aria-controls="list">Menu</button></div>
<nav id="list" aria-label="Course"><ul>${chapters.map(c => {
  if (!c.file) return `<li><span>${c.title}<small>Not written yet</small></span></li>`;
  const on = c.file === here;
  const sections = on && c.sections ? `<ul>${c.sections.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ul>` : "";
  return `<li><a href="${c.file}"${on ? ' aria-current="page"' : ""}>${c.title}</a>${sections}</li>`;
}).join("")}</ul></nav>`;

const menu = document.getElementById("menu");
const open = yes => { side.classList.toggle("open", yes); menu.setAttribute("aria-expanded", yes); };
menu.onclick = () => open(!side.classList.contains("open"));
side.addEventListener("click", e => { if (e.target.closest("nav a")) open(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && side.classList.contains("open")) { open(false); menu.focus(); } });

// highlight the section being read
addEventListener("DOMContentLoaded", () => {
  const links = [...side.querySelectorAll("nav ul ul a")];
  if (!links.length) return;
  const mark = () => {
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let now = null;
    for (const a of links) if (document.querySelector(a.hash).getBoundingClientRect().top <= innerHeight * .3) now = a;
    if (end) now = links.at(-1);
    for (const a of links) a === now ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
  };
  addEventListener("scroll", mark, { passive: true });
  addEventListener("resize", mark);
  addEventListener("load", mark);
  mark();
});
}
