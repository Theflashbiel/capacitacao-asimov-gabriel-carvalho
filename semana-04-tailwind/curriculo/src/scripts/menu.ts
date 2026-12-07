const menu = document.querySelector<HTMLDivElement>("#menu");
const openButton = document.querySelector<HTMLButtonElement>("#open");

function toggleMenu(): void {
    if (!menu) return;

    const isOpen = menu.classList.toggle("grid-rows-[1fr]");
    menu.classList.toggle("grid-rows-[0fr]", !isOpen);
    menu.classList.toggle("opacity-0", !isOpen);
    menu.classList.toggle("invisible", !isOpen);

    openButton?.setAttribute("aria-expanded", String(isOpen));
    openButton?.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");

    const icon = openButton?.querySelector("i");
    icon?.classList.toggle("fa-bars", !isOpen);
    icon?.classList.toggle("fa-times", isOpen);
}

openButton?.addEventListener("click", toggleMenu);
