(function () {
    const dropdownParents = document.querySelectorAll(".hasMenu > .link, .mItem.hasMenu > .mLink");

    function closeAll() {
        document.querySelectorAll(".open").forEach(el => el.classList.remove("open"));
    }

    dropdownParents.forEach(anchor => {
        anchor.addEventListener("click", (e) => {
            
            e.preventDefault();

            const li = anchor.closest(".hasMenu") || anchor.closest(".mItem.hasMenu");
            if (!li) return;

            const isOpen = li.classList.contains("open");
            closeAll();
            if (!isOpen) li.classList.add("open");
        });
    });

    
    document.addEventListener("click", (e) => {
        const inside = e.target.closest(".nav");
        if (!inside) closeAll();
    });

    
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAll();
    });

    
    const style = document.createElement("style");
    style.textContent = `
    .open > .menu { display: block !important; }
  `;
    document.head.appendChild(style);
})();