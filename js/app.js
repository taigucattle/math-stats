/* ============================================================
   数理统计学习应用 - Shared JavaScript
   ============================================================ */

// Highlight current nav link
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Back to top button
    const btn = document.getElementById('backToTop');
    if (btn) {
        window.addEventListener('scroll', function() {
            btn.style.display = window.scrollY > 400 ? 'block' : 'none';
        });
        btn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Tab functionality
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabGroup = this.closest('.tabs');
            const contentGroup = tabGroup.nextElementSibling;
            // Remove active from all tabs in this group
            tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            // Hide all tab contents
            if (contentGroup) {
                contentGroup.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                const targetId = this.getAttribute('data-tab');
                const target = contentGroup.querySelector('#' + targetId);
                if (target) target.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            document.querySelector('.sidebar').classList.toggle('open');
        });
    }
});
