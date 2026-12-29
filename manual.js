// Builds the sidebar and the previous / next links, so that the list of pages is written once.
const PAGES = [
  ["index.html", "Overview"],
  ["first_game.html", "Your first game"],
  ["window.html", "The editor window"],
  ["scenes.html", "Building a scene"],
  ["components.html", "Components"],
  ["behaviors.html", "Behaviors without code"],
  ["reactions.html", "Reactions and rules"],
  ["prefabs.html", "Prefabs"],
  ["assets.html", "Assets and images"],
  ["animation.html", "Animation"],
  ["playing.html", "Playing and exporting"],
  ["help.html", "Shortcuts and problems"],
];

const file = location.pathname.split("/").pop() || "index.html";
const current = Math.max(0, PAGES.findIndex(([url]) => url === file));

const link = (url, text, name) => {
  const a = document.createElement("a");
  a.href = url;
  a.textContent = text;
  if (name) a.className = name;
  return a;
};

const sidebar = document.createElement("nav");
sidebar.id = "sidebar";
sidebar.setAttribute("aria-label", "Pages of the manual");
const subtitle = document.createElement("p");
subtitle.textContent = "Editor manual";
sidebar.append(link("index.html", "Bulgogi", "brand"), subtitle);
PAGES.forEach(([url, title], i) => {
  const page = link(url, title, "page");
  sidebar.append(page);
  if (i !== current) return;
  page.setAttribute("aria-current", "page");
  for (const h of document.querySelectorAll("main h2[id]")) sidebar.append(link("#" + h.id, h.textContent, "section"));
});
document.body.prepend(sidebar);

const next = document.createElement("div");
next.className = "next";
const place = (i, label) => (PAGES[i] ? link(PAGES[i][0], `${label}: ${PAGES[i][1]}`) : document.createElement("span"));
next.append(place(current - 1, "Previous"), place(current + 1, "Next"));
document.querySelector("main").append(next);
if (location.hash) document.querySelector(location.hash)?.scrollIntoView(); // the sidebar moved the page
