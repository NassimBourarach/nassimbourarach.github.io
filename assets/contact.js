const contact = document.querySelector(".footer-email");
if (contact) {
  const button = contact.querySelector("button");
  button.addEventListener("click", () => {
    const address = atob(contact.dataset.contact);
    const link = document.createElement("a");
    link.textContent = address;
    link.href = "mailto:" + address;
    contact.replaceChildren(link);
    link.focus({ preventScroll: true });
  });
  contact.replaceChildren(button);
  button.hidden = false;
}
