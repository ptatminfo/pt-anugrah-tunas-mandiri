// PT Anugrah Tunas Mandiri - interactions
function submitConsultation() {
      const name = document.getElementById('client-name').value.trim();
      const wa = document.getElementById('client-wa').value.trim();
      const service = document.getElementById('service-select').value;
      const location = document.getElementById('project-location').value.trim();
      const notes = document.getElementById('client-notes').value.trim();

      if (!name || !wa) return;

      const message = `Halo PT Anugrah Tunas Mandiri, perkenalkan saya ${name} (${wa}).\n\nSaya ingin konsultasi mengenai layanan:\n*${service}*\n*Lokasi Proyek:* ${location || '-'}\n*Uraian Kebutuhan:* ${notes || '-'}\n\nMohon info dan penawaran teknisnya. Terima kasih.`;
      const encodedUrl = `https://wa.me/6281232691034?text=${encodeURIComponent(message)}`;

      const successBox = document.getElementById('form-success');
      if (successBox) {
        successBox.innerHTML = `
          <div class="flex items-start gap-3">
            <span class="material-symbols-outlined text-status-success text-[24px]">check_circle</span>
            <div class="flex flex-col gap-1">
              <span class="font-bold text-primary">Mengalihkan ke WhatsApp Resmi PT ATM...</span>
              <span class="text-on-surface-variant text-body-sm">Jika WhatsApp tidak otomatis terbuka dalam beberapa detik, silakan <a href="${encodedUrl}" target="_blank" rel="noopener noreferrer" class="font-bold text-primary underline">klik tautan WhatsApp ini langsung</a>.</span>
            </div>
          </div>
        `;
        successBox.classList.remove('hidden');
      }

      // Direct redirection - eliminates popup blocking across all mobile browsers
      window.location.href = encodedUrl;
    }

    function filterProjects(year, btn) {
      const buttons = document.querySelectorAll('.project-filter-btn');
      buttons.forEach(b => {
        b.classList.remove('bg-primary', 'text-on-primary', 'shadow-sm');
        b.classList.add('text-on-surface-variant');
      });
      if (btn) {
        btn.classList.remove('text-on-surface-variant');
        btn.classList.add('bg-primary', 'text-on-primary', 'shadow-sm');
      }

      const rows = document.querySelectorAll('#project-table-body tr');
      const searchInput = document.getElementById('project-search');
      const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

      rows.forEach(row => {
        const rowYear = row.getAttribute('data-year');
        const rowText = row.textContent.toLowerCase();
        const matchYear = (year === 'all' || rowYear === year);
        const matchSearch = (!query || rowText.includes(query));

        if (matchYear && matchSearch) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });

      updateProjectCount();
    }

    function searchProjects() {
      const activeBtn = document.querySelector('.project-filter-btn.bg-primary');
      const activeYear = activeBtn ? activeBtn.getAttribute('data-year') : 'all';
      filterProjects(activeYear, activeBtn);
    }

    function updateProjectCount() {
      const visibleRows = document.querySelectorAll('#project-table-body tr:not([style*="display: none"])');
      const counter = document.getElementById('visible-project-count');
      if (counter) {
        counter.textContent = `Menampilkan ${visibleRows.length} Pekerjaan Selesai & Berjalan`;
      }
    }

    function toggleMobileMenu() {
      const drawer = document.getElementById('mobile-nav-drawer');
      const icon = document.getElementById('mobile-menu-icon');
      if (!drawer) return;
      const isHidden = drawer.classList.contains('hidden');
      if (isHidden) {
        drawer.classList.remove('hidden');
        if (icon) icon.textContent = 'close';
      } else {
        drawer.classList.add('hidden');
        if (icon) icon.textContent = 'menu';
      }
    }

    // Scroll spy for active navigation state
    document.addEventListener('DOMContentLoaded', () => {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('#desktop-nav .nav-link');

      window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 160;
        sections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
          }
        });

        navLinks.forEach(link => {
          link.classList.remove('bg-primary-container', 'text-on-primary-container', 'font-semibold');
          link.classList.add('text-on-surface-variant');
          if (link.getAttribute('href') === `#${current}`) {
            link.classList.remove('text-on-surface-variant');
            link.classList.add('bg-primary-container', 'text-on-primary-container', 'font-semibold');
          }
        });
      });
    });
