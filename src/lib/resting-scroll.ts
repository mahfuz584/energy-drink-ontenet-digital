export function restingScroll(section: Element) {
  const rect = section.getBoundingClientRect();
  const slot = section.querySelector("[data-can-slot]");
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  let destination = rect.top + window.scrollY;

  if (slot && rect.height > window.innerHeight) {
    const box = slot.getBoundingClientRect();
    destination =
      box.top + window.scrollY + box.height / 2 - window.innerHeight / 2;
  }

  return Math.min(Math.max(destination, 0), Math.max(maxScroll, 0));
}
