class HeaderComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <header class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 py-4 lg:px-10">
        <div class="flex items-center gap-4 text-white">
            <div class="flex items-center justify-center bg-primary size-10 rounded">
                <span class="material-symbols-outlined text-white" style="font-size: 28px;">fitness_center</span>
            </div>
            <a href="index.html" class="text-white text-2xl font-bold uppercase tracking-widest font-condensed">Iron Grit</a>
        </div>
        <div class="hidden md:flex items-center gap-8">
            <nav class="flex items-center gap-8">
                <a class="text-white/70 hover:text-primary text-sm font-medium uppercase tracking-widest transition-colors"
                    href="index.html">Home</a>
                <a class="text-white/70 hover:text-primary text-sm font-medium uppercase tracking-widest transition-colors"
                    href="tracker.html">WOD</a>
                <a class="text-white/70 hover:text-primary text-sm font-medium uppercase tracking-widest transition-colors"
                    href="memberships.html">Memberships</a>
                <a class="text-white/70 hover:text-primary text-sm font-medium uppercase tracking-widest transition-colors"
                    href="#">Schedule</a>
            </nav>
            <a href="memberships.html"
                class="group relative overflow-hidden bg-primary px-6 py-2 text-white font-bold uppercase tracking-wider text-sm rounded hover:bg-red-700 transition-all duration-300">
                <span class="relative z-10">Join Now</span>
                <div
                    class="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white mix-blend-difference transition-transform duration-300">
                </div>
            </a>
        </div>
        <button class="md:hidden text-white" id="mobile-menu-btn">
            <span class="material-symbols-outlined">menu</span>
        </button>
    </header>
    <div id="mobile-menu" class="fixed inset-0 z-[60] bg-background-dark hidden md:hidden">
        <div class="flex flex-col items-center justify-center h-full gap-8">
            <button class="absolute top-6 right-6 text-white" id="close-menu-btn">
                <span class="material-symbols-outlined text-4xl">close</span>
            </button>
            <a class="text-white text-3xl font-bold uppercase tracking-widest font-condensed hover:text-primary transition-colors" href="index.html">Home</a>
            <a class="text-white text-3xl font-bold uppercase tracking-widest font-condensed hover:text-primary transition-colors" href="tracker.html">WOD</a>
            <a class="text-white text-3xl font-bold uppercase tracking-widest font-condensed hover:text-primary transition-colors" href="memberships.html">Memberships</a>
            <a class="text-white text-3xl font-bold uppercase tracking-widest font-condensed hover:text-primary transition-colors" href="#">Schedule</a>
            <a href="memberships.html" class="bg-primary px-8 py-3 text-white font-bold uppercase tracking-wider text-xl rounded">Join Now</a>
        </div>
    </div>
        `;

        const menuBtn = this.querySelector('#mobile-menu-btn');
        const closeBtn = this.querySelector('#close-menu-btn');
        const menu = this.querySelector('#mobile-menu');

        menuBtn?.addEventListener('click', () => {
            menu?.classList.toggle('hidden');
            document.body.classList.toggle('overflow-hidden');
        });

        closeBtn?.addEventListener('click', () => {
            menu?.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        });

        // Close menu on link click
        this.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                menu?.classList.add('hidden');
                document.body.classList.remove('overflow-hidden');
            });
        });
    }
}

customElements.define('header-component', HeaderComponent);
