class FooterComponent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <footer class="bg-[#181112] text-white pt-20 pb-10 border-t border-[#3a272a] relative overflow-hidden">
        <div class="absolute inset-0 opacity-5 pointer-events-none"
            style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');">
        </div>
        <div class="container mx-auto px-4 relative z-10">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div class="col-span-1 md:col-span-2">
                    <div class="flex items-center gap-3 mb-6">
                        <span class="material-symbols-outlined text-primary text-4xl">fitness_center</span>
                        <h2 class="text-3xl font-condensed font-bold uppercase">Iron Grit</h2>
                    </div>
                    <p class="text-gray-400 max-w-sm mb-6">
                        An elite athletic facility for those who refuse mediocrity. Located in the heart of the
                        industrial district.
                    </p>
                    <div class="flex gap-4">
                        <a class="w-10 h-10 border border-white/20 flex items-center justify-center rounded hover:bg-primary hover:border-primary transition-colors text-gray-400 hover:text-white"
                            href="#">
                            <svg class="w-5 h-5" fill="currentColor" viewbox="0 0 24 24">
                                <path
                                    d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z">
                                </path>
                            </svg>
                        </a>
                        <a class="w-10 h-10 border border-white/20 flex items-center justify-center rounded hover:bg-primary hover:border-primary transition-colors text-gray-400 hover:text-white"
                            href="#">
                            <svg class="w-5 h-5" fill="currentColor" viewbox="0 0 24 24">
                                <path
                                    d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.85-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>
                <div>
                    <h4
                        class="text-white font-bold uppercase mb-6 tracking-widest border-b border-primary/30 pb-2 inline-block">
                        Navigation</h4>
                    <ul class="space-y-3">
                        <li><a class="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wide"
                                href="index.html">Home</a></li>
                        <li><a class="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wide"
                                href="tracker.html">WOD</a></li>
                        <li><a class="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wide"
                                href="memberships.html">Memberships</a></li>
                        <li><a class="text-gray-400 hover:text-primary transition-colors text-sm uppercase tracking-wide"
                                href="#">Schedule</a></li>
                    </ul>
                </div>
                <div>
                    <h4
                        class="text-white font-bold uppercase mb-6 tracking-widest border-b border-primary/30 pb-2 inline-block">
                        Location</h4>
                    <div class="space-y-4">
                        <div class="h-32 bg-gray-800 rounded-sm relative overflow-hidden group">
                            <div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAbTTGplhVJ-2PiVHBxnmdg8q3r75GADy5qTwLw30vOktaNwMr0pYN7nct6ieF06Em1EiJ4uITYYqHhSeJIMjMa2yDL7v359sYPD9DrGpWwTLtcGLQXS4UwHyqivlxmfu9giCpCeriLWdZXuoSelTADviybXFlJ0m1m6vpn7b0GpyBhLTdVFcxi6Amcb73u2lCNUKoUsQjbPezka8izbsWGqhBjvhyK8RsVaGb3V9GtITsot6pflfaBwhap8f8L75yE4NqNmlkhPrDj');">
                            </div>
                            <div class="absolute inset-0 bg-black/40 flex items-center justify-center">
                                <span class="material-symbols-outlined text-white">map</span>
                            </div>
                        </div>
                        <p class="text-gray-400 text-sm">
                            1900 Industrial Blvd,<br />
                            Los Angeles, CA 90021
                        </p>
                    </div>
                </div>
            </div>
            <div
                class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-widest">
                <p>&copy; 2023 Iron Grit Athletic Club. All Rights Reserved.</p>
                <div class="flex gap-6 mt-4 md:mt-0">
                    <a class="hover:text-white" href="#">Privacy</a>
                    <a class="hover:text-white" href="#">Terms</a>
                    <a class="hover:text-white" href="#">Waiver</a>
                </div>
            </div>
        </div>
    </footer>
        `;
    }
}

customElements.define('footer-component', FooterComponent);
