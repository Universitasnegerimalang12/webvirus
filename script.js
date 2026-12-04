tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        serif: ['Fraunces', 'Georgia', 'serif'],
                        sans: ['Plus Jakarta Sans', 'sans-serif'],
                    },
                    colors: {
                        maroon: {
                            50: '#FDF3F4',
                            100: '#FCE4E6',
                            200: '#F8CBD0',
                            300: '#F1A4AC',
                            400: '#E5707D',
                            500: '#C94150',
                            600: '#9E2A33',
                            700: '#7C1D26',
                            800: '#63171F',
                            900: '#4F131A',
                        },
                        terracotta: {
                            50: '#FAF3EE',
                            100: '#F3E5DC',
                            200: '#E7CCB9',
                            300: '#D6AB8E',
                            400: '#C28562',
                            500: '#A96643',
                            600: '#8B4F32',
                            700: '#6E4234',
                            800: '#4A2C23',
                            900: '#331D17',
                        }
                    },
                    boxShadow: {
                        'tactile': '0 10px 28px -6px rgba(74, 44, 35, 0.14), 0 2px 6px -1px rgba(124, 29, 38, 0.08)',
                        'tactile-hover': '0 20px 38px -10px rgba(124, 29, 38, 0.22), 0 4px 12px -2px rgba(74, 44, 35, 0.12)',
                        'modal': '0 32px 70px -12px rgba(51, 29, 23, 0.45)',
                    }
                }
            }
        }

// ---------------------------------------------------------------------
        // 1. KONFIGURASI 7 FITUR BENTO GRID & POP-UP
        // ---------------------------------------------------------------------
        const featuresList = [
            {
                id: 'kata-pengantar',
                title: 'Kata Pengantar',
                badge: 'Pembuka Modul',
                gridSpan: 'md:col-span-3 lg:col-span-5',
                theme: 'maroon',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`
            },
            {
                id: 'glosarium',
                title: 'Glosarium',
                badge: 'Kamus Istilah',
                gridSpan: 'md:col-span-3 lg:col-span-7',
                theme: 'terracotta',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"/></svg>`
            },
            {
                id: 'materi',
                title: 'Materi Pembelajaran',
                badge: 'Bahan Ajar',
                gridSpan: 'md:col-span-3 lg:col-span-4',
                theme: 'cream',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>`
            },
            {
                id: 'video',
                title: 'Video Pembelajaran',
                badge: 'Audio Visual',
                gridSpan: 'md:col-span-3 lg:col-span-4',
                theme: 'maroon',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"/></svg>`
            },
            {
                id: 'game',
                title: 'Game Latihan Soal',
                badge: 'Evaluasi Seru',
                gridSpan: 'md:col-span-6 lg:col-span-4',
                theme: 'terracotta',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z"/></svg>`
            },
            {
                id: 'elkpd',
                title: 'E-LKPD',
                badge: 'Lembar Kerja',
                gridSpan: 'md:col-span-6 lg:col-span-8',
                theme: 'banner',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"/></svg>`
            },
            {
                id: 'profil',
                title: 'Profil Pengembang',
                badge: 'Identitas',
                gridSpan: 'md:col-span-6 lg:col-span-4',
                theme: 'cream',
                iconSvg: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>`
            }
        ];

        // Urutan logis 1 sampai 7 untuk tombol Sebelumnya / Berikutnya
        const orderedFeatureIds = [
            'kata-pengantar',
            'glosarium',
            'materi',
            'video',
            'game',
            'elkpd',
            'profil'
        ];

        let lastFocusId = null;
        let activeModalId = null;

        // ---------------------------------------------------------------------
        // 2. DATA GLOSARIUM (16 ISTILAH LENGKAP)
        // ---------------------------------------------------------------------
        const glossaryTerms = [
            {
                term: 'Human Papillomavirus (HPV)',
                cat: 'Virologi',
                desc: 'Kelompok virus DNA berukuran kecil tanpa selubung yang menginfeksi sel-sel epitel pada kulit maupun membran mukosa manusia. Terdiri dari lebih dari 200 tipe.'
            },
            {
                term: 'Kapsid Ikosahedral',
                cat: 'Virologi',
                desc: 'Selubung protein pelindung materi genetik virus yang berbentuk polihedron bersisi 20. Pada HPV, kapsid tersusun atas protein utama L1 dan protein minor L2.'
            },
            {
                term: 'DNA Sirkuler Untai Ganda',
                cat: 'Virologi',
                desc: 'Materi genetik berbentuk cincin beruntai ganda (dsDNA) di dalam partikel HPV yang membawa kode genetik untuk replikasi virus di inti sel inang.'
            },
            {
                term: 'Sel Epitel',
                cat: 'Virologi',
                desc: 'Jaringan sel yang melapisi permukaan luar tubuh (kulit) serta permukaan dalam rongga dan saluran tubuh (mukosa), yang menjadi target infeksi HPV.'
            },
            {
                term: 'Onkogenik / Risiko Tinggi',
                cat: 'Virologi',
                desc: 'Tipe HPV berisiko tinggi (seperti HPV-16 dan HPV-18) yang mampu memicu perubahan sel normal menjadi sel prakanker hingga kanker apabila infeksi berlangsung menetap.'
            },
            {
                term: 'Kutil Kelamin / Risiko Rendah',
                cat: 'Virologi',
                desc: 'Pertumbuhan jaringan jinak pada kulit atau area mukosa yang umumnya disebabkan oleh infeksi tipe HPV risiko rendah (seperti HPV-6 dan HPV-11) dan tidak memicu kanker.'
            },
            {
                term: 'Kanker Serviks',
                cat: 'Virologi',
                desc: 'Pertumbuhan sel abnormal yang tidak terkendali pada leher rahim (serviks), yang sebagian besar kasusnya dipicu oleh infeksi persisten HPV tipe onkogenik.'
            },
            {
                term: 'Vaksin Rekombinan / VLP',
                cat: 'Imunologi',
                desc: 'Vaksin berbasis Virus-Like Particles (VLP) yang meniru struktur protein kapsid L1 HPV tanpa mengandung DNA virus, sehingga aman dan tidak dapat menyebabkan infeksi.'
            },
            {
                term: 'Antibodi',
                cat: 'Imunologi',
                desc: 'Protein pelindung (imunoglobulin) yang dihasilkan oleh sel limfosit B untuk mengenali, mengikat, dan menetralkan partikel virus sebelum masuk ke sel tubuh.'
            },
            {
                term: 'Sistem Imun Adaptif',
                cat: 'Imunologi',
                desc: 'Pertahanan tubuh spesifik yang melibatkan limfosit B dan T untuk mengenali patogen tertentu serta membentuk sel memori imunologis jangka panjang.'
            },
            {
                term: 'Antigen',
                cat: 'Imunologi',
                desc: 'Molekul atau bagian struktur mikroorganisme (seperti protein permukaan kapsid HPV) yang dikenali sistem kekebalan tubuh sehingga merangsang produksi antibodi.'
            },
            {
                term: 'Skrining Pap Smear & Tes IVA',
                cat: 'Imunologi',
                desc: 'Metode pemeriksaan deteksi dini pada leher rahim untuk menemukan perubahan sel abnormal sejak tahap prakanker sebelum berkembang lebih lanjut.'
            },
            {
                term: 'Problem Based Learning (PBL)',
                cat: 'PBL & SSI',
                desc: 'Model pembelajaran aktif yang menjadikan permasalahan nyata dan kontekstual sebagai titik awal bagi peserta didik untuk menyelidiki konsep sains dan merumuskan solusi.'
            },
            {
                term: 'Socioscientific Issues (SSI)',
                cat: 'PBL & SSI',
                desc: 'Pendekatan pembelajaran yang mengangkat isu sosial kontroversial terkait sains (seperti misinformasi vaksinasi dan stigma penyakit) untuk melatih literasi dan empati.'
            },
            {
                term: 'Stigma Sosial',
                cat: 'PBL & SSI',
                desc: 'Cap negatif, prasangka, atau pengucilan yang diberikan masyarakat kepada penderita suatu penyakit akibat rendahnya pemahaman ilmiah dan empati sosial.'
            },
            {
                term: 'Literasi Sains',
                cat: 'PBL & SSI',
                desc: 'Kemampuan memahami konsep biologi, mengevaluasi informasi kesehatan berdasarkan bukti ilmiah, dan membedakan fakta medis dari hoaks.'
            }
        ];

        // ---------------------------------------------------------------------
        // 3. DATA VIDEO PEMBELAJARAN (3 VIDEO YOUTUBE)
        // ---------------------------------------------------------------------
        const videoItems = [
            {
                num: 1,
                title: 'Video 1: Mengenal Struktur & Karakteristik HPV',
                desc: 'Pelajari bagaimana struktur virus HPV menginfeksi sel epitel serta perbedaannya dengan sel tubuh manusia.',
                embedUrl: 'https://www.youtube.com/embed/xinSerxfVYc',
                ytUrl: 'https://youtu.be/xinSerxfVYc?si=9B5qYnxARZ4eaR0w'
            },
            {
                num: 2,
                title: 'Video 2: Respons Sistem Imun & Cara Kerja Vaksin HPV',
                desc: 'Amati mekanisme sistem kekebalan tubuh dalam mengenali antigen virus dan membentuk antibodi pelindung.',
                embedUrl: 'https://www.youtube.com/embed/WxzwlMNKZEw',
                ytUrl: 'https://youtu.be/WxzwlMNKZEw?si=R_v3-4d7EBZZjcRr'
            },
            {
                num: 3,
                title: 'Video 3: Pencegahan, Literasi Kesehatan & Isu Sosial',
                desc: 'Pahami urgensi pencegahan dini, menepis misinformasi, dan membangun empati tanpa stigma.',
                embedUrl: 'https://www.youtube.com/embed/YO2skvqvaX4',
                ytUrl: 'https://youtu.be/YO2skvqvaX4?si=7xc-eha17-Od7QCD'
            }
        ];

        // ---------------------------------------------------------------------
        // 4. DATA MINI-GAME "CEK FAKTA VS MITOS HPV" (5 PERNYATAAN)
        // ---------------------------------------------------------------------
        const factMythStatements = [
            {
                statement: 'Vaksin HPV mengandung virus hidup yang dapat membuat penerimanya tertular kanker serviks.',
                answer: 'MITOS',
                reason: 'Vaksin HPV dibuat dari partikel menyerupai kapsid (VLP) yang sama sekali tidak mengandung DNA virus, sehingga mustahil menyebabkan infeksi atau kanker.'
            },
            {
                statement: 'Infeksi HPV risiko tinggi yang berlangsung menetap dalam jangka panjang dapat memicu perubahan sel normal menjadi sel kanker.',
                answer: 'FAKTA',
                reason: 'Tipe onkogenik seperti HPV-16 dan HPV-18 dapat mengganggu regulasi pembelahan sel epitel apabila tidak berhasil dibersihkan oleh sistem imun.'
            },
            {
                statement: 'Program vaksinasi HPV remaja terbukti secara ilmiah menyebabkan gangguan kesuburan atau kemandulan.',
                answer: 'MITOS',
                reason: 'Berbagai penelitian medis dan badan kesehatan dunia memastikan vaksin HPV aman dan tidak memengaruhi fungsi reproduksi maupun kesuburan.'
            },
            {
                statement: 'Penderita atau penyintas penyakit terkait HPV berhak mendapatkan dukungan moral dan empati, bukan dikucilkan.',
                answer: 'FAKTA',
                reason: 'Stigma sosial hanya menghambat deteksi dini dan pengobatan. Sikap ilmiah dan empatik sangat penting dalam menjaga kesehatan masyarakat.'
            },
            {
                statement: 'Vaksinasi HPV bekerja dengan melatih sistem imun membentuk antibodi spesifik sebelum tubuh terpapar virus.',
                answer: 'FAKTA',
                reason: 'Antibodi memori yang terbentuk setelah vaksinasi akan segera mengenali dan menetralkan partikel HPV jika suatu hari masuk ke tubuh.'
            }
        ];

        let userFactAnswers = {};

        // ---------------------------------------------------------------------
        // NAVIGASI HALAMAN DEPAN <-> DASHBOARD BENTO HUB
        // ---------------------------------------------------------------------
        function openDashboardHub() {
            const landing = document.getElementById('landing-screen');
            const hub = document.getElementById('dashboard-hub');
            landing.classList.add('hidden');
            hub.classList.remove('hidden');
            hub.classList.add('flex', 'screen-reveal');
            renderBentoGrid();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function backToLanding() {
            closeFeatureModal();
            const landing = document.getElementById('landing-screen');
            const hub = document.getElementById('dashboard-hub');
            hub.classList.add('hidden');
            hub.classList.remove('flex');
            landing.classList.remove('hidden');
            landing.classList.add('screen-reveal');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // ---------------------------------------------------------------------
        // RENDER BENTO GRID 7 KARTU INTERAKTIF
        // ---------------------------------------------------------------------
        function renderBentoGrid() {
            const grid = document.getElementById('bento-grid');

            grid.innerHTML = featuresList.map(item => {
                // Variasi visual kartu Bento agar dinamis, hangat, dan tidak monoton
                let cardClasses = '';
                let iconBoxClasses = '';
                let titleClasses = '';

                if (item.theme === 'maroon') {
                    cardClasses = 'bg-gradient-to-br from-maroon-800 via-maroon-700 to-terracotta-800 text-white border-maroon-700 shadow-tactile hover:shadow-tactile-hover';
                    iconBoxClasses = 'bg-white/15 text-white border border-white/20';
                    titleClasses = 'text-white';
                } else if (item.theme === 'terracotta') {
                    cardClasses = 'bg-gradient-to-br from-terracotta-100 to-terracotta-200/80 text-terracotta-900 border-terracotta-300 shadow-tactile hover:shadow-tactile-hover';
                    iconBoxClasses = 'bg-terracotta-800 text-terracotta-50';
                    titleClasses = 'text-terracotta-900';
                } else if (item.theme === 'banner') {
                    cardClasses = 'bg-gradient-to-r from-terracotta-800 via-maroon-800 to-maroon-700 text-white border-terracotta-700 shadow-tactile hover:shadow-tactile-hover';
                    iconBoxClasses = 'bg-terracotta-50 text-maroon-800';
                    titleClasses = 'text-white';
                } else {
                    cardClasses = 'bg-white/95 text-terracotta-900 border-terracotta-200 shadow-tactile hover:shadow-tactile-hover hover:border-maroon-300';
                    iconBoxClasses = 'bg-maroon-50 text-maroon-700 border border-maroon-200';
                    titleClasses = 'text-maroon-900';
                }

                return `
                    <button data-feature="${item.id}" onclick="openFeatureModal('${item.id}')" class="bento-card ${item.gridSpan} ${cardClasses} border-2 rounded-[1.75rem] min-h-32 p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer relative overflow-hidden group">
                        <div class="flex items-center gap-4 min-w-0">
                            <div class="w-12 h-12 rounded-2xl ${iconBoxClasses} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                                ${item.iconSvg}
                            </div>
                            <h3 class="font-serif text-lg sm:text-xl lg:text-2xl font-bold ${titleClasses} leading-snug">${item.title}</h3>
                        </div>
                        <div class="flex items-center gap-2 shrink-0">
                            <span class="w-9 h-9 rounded-full ${item.theme === 'maroon' || item.theme === 'banner' ? 'bg-white/15 text-white' : 'bg-maroon-700 text-white'} flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
                            </span>
                        </div>
                    </button>
                `;
            }).join('');
        }

        // ---------------------------------------------------------------------
        // POP-UP MODAL CONTROLLER
        // ---------------------------------------------------------------------
        function openFeatureModal(featureId) {
            activeModalId = featureId;
            lastFocusId = featureId;

            const featureObj = featuresList.find(f => f.id === featureId);
            const orderIndex = orderedFeatureIds.indexOf(featureId);

            // Update Header Modal
            document.getElementById('modal-header-icon').innerHTML = featureObj.iconSvg;
            document.getElementById('modal-step-badge').textContent = `Fitur ${String(orderIndex + 1).padStart(2, '0')} dari 07 • ${featureObj.badge}`;
            document.getElementById('modal-title').textContent = featureObj.title;

            // Update Tombol Navigasi Sebelumnya / Berikutnya
            const prevBtn = document.getElementById('btn-prev-feature');
            const nextBtn = document.getElementById('btn-next-feature');

            const prevIdx = (orderIndex - 1 + orderedFeatureIds.length) % orderedFeatureIds.length;
            const nextIdx = (orderIndex + 1) % orderedFeatureIds.length;
            const prevObj = featuresList.find(f => f.id === orderedFeatureIds[prevIdx]);
            const nextObj = featuresList.find(f => f.id === orderedFeatureIds[nextIdx]);

            prevBtn.querySelector('span').textContent = `Sebelumnya: ${prevObj.title}`;
            nextBtn.querySelector('span').textContent = `Berikutnya: ${nextObj.title}`;

            // Render Isi Modal Sesuai Fitur
            const modalBody = document.getElementById('modal-body');
            modalBody.scrollTop = 0;
            modalBody.innerHTML = buildModalContent(featureId);

            // Jalankan inisialisasi khusus jika diperlukan
            if (featureId === 'glosarium') {
                renderGlossaryCards('Semua', '');
            } else if (featureId === 'game') {
                renderFactMythGame();
            }

            // Tampilkan Overlay & Animasi Pop-Up
            const overlay = document.getElementById('feature-modal-overlay');
            const box = document.getElementById('feature-modal-box');
            overlay.classList.remove('hidden');
            overlay.classList.add('flex');
            box.classList.remove('modal-pop-in');
            void box.offsetWidth;
            box.classList.add('modal-pop-in');

            document.body.style.overflow = 'hidden';
            const closeBtn = overlay.querySelector('[aria-label="Tutup Pop-Up"]');
            if (closeBtn) closeBtn.focus({ preventScroll: true });
        }

        function closeFeatureModal() {
            const overlay = document.getElementById('feature-modal-overlay');
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
            document.body.style.overflow = '';
            const vf = document.getElementById('active-video-iframe');
            if (vf) vf.src = 'about:blank';
            const wasOpen = activeModalId !== null;
            activeModalId = null;
            if (wasOpen && lastFocusId) {
                const back = document.querySelector(`[data-feature="${lastFocusId}"]`);
                if (back) back.focus({ preventScroll: true });
            }
        }

        function handleBackdropClick(event) {
            if (event.target.id === 'feature-modal-overlay') {
                closeFeatureModal();
            }
        }

        function navigateFeature(direction) {
            if (!activeModalId) return;
            const currentIdx = orderedFeatureIds.indexOf(activeModalId);
            const targetIdx = (currentIdx + direction + orderedFeatureIds.length) % orderedFeatureIds.length;
            openFeatureModal(orderedFeatureIds[targetIdx]);
        }

        // Dukungan tombol ESC untuk menutup modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && activeModalId) {
                closeFeatureModal();
            }
            if (e.key === 'Tab' && activeModalId) {
                const box = document.getElementById('feature-modal-box');
                const f = [...box.querySelectorAll('button, a[href], input, textarea, iframe')].filter(el => !el.disabled && el.offsetParent !== null);
                if (!f.length) return;
                const first = f[0], last = f[f.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        });

        // ---------------------------------------------------------------------
        // PEMBANGUN KONTEN MASING-MASING POP-UP MODAL
        // ---------------------------------------------------------------------
        function buildModalContent(id) {
            switch (id) {
                case 'kata-pengantar':
                    return `
                        <div class="bg-white border border-terracotta-200 rounded-3xl p-6 sm:p-9 shadow-xs">
                            <div class="max-w-2xl mx-auto space-y-5 text-terracotta-900 text-sm sm:text-[16.5px] leading-[1.85] text-justify">
                                <p class="first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-maroon-700 first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                                    Puji syukur penulis panjatkan ke hadirat Tuhan Yang Maha Esa karena atas rahmat dan karunia-Nya, penulis dapat menyelesaikan penyusunan Modul Ajar Biologi pada materi Virus, khususnya <em>Human Papillomavirus</em> (HPV), untuk peserta didik SMA Fase E. Modul ajar ini disusun sebagai panduan pelaksanaan pembelajaran yang diharapkan dapat membantu peserta didik memahami konsep virus dan kaitannya dengan kesehatan melalui kegiatan pembelajaran yang aktif, kontekstual, dan bermakna.
                                </p>
                                <p>
                                    Modul ajar ini dirancang menggunakan model <em>Problem Based Learning</em> (PBL) yang mengintegrasikan pendekatan <em>Socioscientific Issues</em> (SSI) melalui isu kesehatan terkait HPV. Pembelajaran diawali dengan penyajian permasalahan kontekstual mengenai penularan HPV, vaksinasi, serta stigma sosial terhadap penderita. Melalui tahapan pembelajaran PBL, peserta didik diarahkan untuk mengidentifikasi masalah, merumuskan dugaan sementara, melakukan penyelidikan, menganalisis informasi dari berbagai sumber terpercaya, hingga mengembangkan dan mengomunikasikan solusi berdasarkan bukti ilmiah.
                                </p>
                                <p>
                                    Selain mengembangkan pemahaman konsep biologi mengenai struktur dan karakteristik HPV, respons sistem kekebalan tubuh, serta prinsip kerja vaksinasi, modul ajar ini juga bertujuan untuk meningkatkan keterampilan berpikir kritis, literasi sains dan digital, serta kemampuan berkomunikasi dan bekerja sama. Pembelajaran ini diharapkan dapat menumbuhkan sikap empati, kepedulian terhadap kesehatan, dan kesadaran untuk tidak melakukan stigma maupun diskriminasi terhadap penderita HPV.
                                </p>
                                <p>
                                    Modul Ajar Biologi ini masih memiliki berbagai kekurangan, sehingga penulis mengharapkan kritik, saran, dan masukan yang membangun dari berbagai pihak demi penyempurnaan modul ajar ini pada masa mendatang. Penulis berharap modul ajar ini dapat memberikan manfaat bagi pendidik maupun peserta didik dalam mendukung pelaksanaan pembelajaran biologi yang inovatif, kontekstual, dan berorientasi pada pengembangan pengetahuan, keterampilan, serta sikap ilmiah.
                                </p>
                                <div class="pt-6 mt-6 border-t border-terracotta-200 flex justify-end">
                                    <div class="text-right">
                                        <p class="font-medium text-terracotta-700">Malang, Desember 2026</p>
                                        <div class="h-8"></div>
                                        <p class="font-serif font-bold text-lg text-maroon-800">Penulis</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;

                case 'glosarium':
                    return `
                        <div class="space-y-5">
                            <div class="bg-white border border-terracotta-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row gap-3">
                                <div class="relative flex-1">
                                    <svg class="w-4 h-4 text-terracotta-600 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"/>
                                    </svg>
                                    <input id="glos-search-input" type="text" placeholder="Ketik kata sulit (misal: Kapsid, Onkogenik, Pap Smear, Stigma)..." oninput="handleGlossaryFilter()" class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-terracotta-50 border border-terracotta-200 text-sm text-terracotta-900 placeholder-terracotta-600/70 focus:outline-none focus:ring-2 focus:ring-maroon-600">
                                </div>
                                <div class="flex flex-wrap gap-1.5" id="glos-cat-buttons">
                                    <button onclick="selectGlossaryCat('Semua')" data-cat="Semua" class="glos-cat-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-maroon-700 text-white cursor-pointer">Semua (16)</button>
                                    <button onclick="selectGlossaryCat('Virologi')" data-cat="Virologi" class="glos-cat-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-200 cursor-pointer">Virologi</button>
                                    <button onclick="selectGlossaryCat('Imunologi')" data-cat="Imunologi" class="glos-cat-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-200 cursor-pointer">Imunologi</button>
                                    <button onclick="selectGlossaryCat('PBL & SSI')" data-cat="PBL & SSI" class="glos-cat-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-200 cursor-pointer">PBL &amp; SSI</button>
                                </div>
                            </div>

                            <div id="glos-cards-container" class="grid grid-cols-1 md:grid-cols-2 gap-3.5"></div>
                        </div>
                    `;

                case 'materi':
                    return `
                        <div class="space-y-4">
                            <div class="flex items-start gap-4 rounded-3xl border border-terracotta-200 bg-white p-4 sm:p-5 shadow-sm">
                                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-maroon-100 text-maroon-800">
                                    <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                                    </svg>
                                </span>
                                <p class="text-sm sm:text-base leading-6 text-terracotta-800">
                                    Pelajari karakteristik HPV, penularan, sistem imun, dan vaksinasi. Gunakan sumber tepercaya untuk memahami isu kesehatan tanpa stigma.
                                </p>
                            </div>

                            <!-- Tombol Aksi Besar Link Materi Google Drive -->
                            <div class="bg-gradient-to-r from-maroon-800 via-maroon-700 to-terracotta-800 rounded-3xl p-4 sm:p-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-tactile">
                                <div class="text-center sm:text-left">
                                    <span class="text-[11px] font-bold uppercase tracking-widest text-maroon-200">Sumber Belajar</span>
                                    <h4 class="font-serif text-xl font-bold mt-0.5">Materi HPV</h4>
                                    <p class="text-xs sm:text-sm text-terracotta-100 mt-1">Bahan bacaan, artikel ilmiah, dan infografis.</p>
                                </div>
                                <a href="https://drive.google.com/drive/folders/1ltpoUjoQP7QcGUqnohhOcdLa-uTaruDT" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-2.5 bg-terracotta-50 hover:bg-white text-maroon-800 font-bold text-sm px-6 py-3.5 rounded-2xl shadow-md transition-transform hover:-translate-y-0.5">
                                    <span>Buka Materi</span>
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                                </a>
                            </div>
                        </div>
                    `;

                case 'video':
                    return `
                        <div class="space-y-5">
                            <!-- Tab Selector Playlist Video -->
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5" id="video-playlist-tabs">
                                ${videoItems.map((v, idx) => `
                                    <button onclick="switchVideoPlayer(${idx})" id="vid-tab-${idx}" class="p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${idx === 0 ? 'bg-maroon-700 text-white border-maroon-700 shadow-sm' : 'bg-white text-terracotta-900 border-terracotta-200 hover:bg-terracotta-100'}">
                                        <span class="block text-[11px] font-bold uppercase opacity-80">Tayangan 0${v.num}</span>
                                        <span class="font-serif font-bold text-sm line-clamp-1 mt-0.5">${v.title.replace(`Video ${v.num}: `, '')}</span>
                                    </button>
                                `).join('')}
                            </div>

                            <!-- Pemutar Video Utama 16:9 -->
                            <div class="bg-white border border-terracotta-200 rounded-3xl p-4 sm:p-6 shadow-xs space-y-4">
                                <div class="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <h4 id="active-video-title" class="font-serif text-lg sm:text-xl font-bold text-maroon-900">${videoItems[0].title}</h4>
                                        <p id="active-video-desc" class="text-xs sm:text-sm text-terracotta-700 mt-0.5">${videoItems[0].desc}</p>
                                    </div>
                                    <a id="active-video-link" href="${videoItems[0].ytUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-maroon-50 hover:bg-maroon-100 text-maroon-800 border border-maroon-200 text-xs font-bold transition-colors">
                                        <span>Buka di YouTube</span>
                                        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                                    </a>
                                </div>

                                <div class="relative w-full aspect-video rounded-2xl overflow-hidden bg-terracotta-900 border border-terracotta-300 shadow-inner">
                                    <iframe id="active-video-iframe" class="w-full h-full" src="${videoItems[0].embedUrl}" title="${videoItems[0].title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                                </div>
                            </div>

                            <!-- Daftar Tautan Cepat Semua Video -->
                            <div class="bg-terracotta-100/80 border border-terracotta-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                                <span class="font-semibold text-terracotta-800">Tautan Langsung Ketiga Video YouTube:</span>
                                <div class="flex flex-wrap gap-2">
                                    ${videoItems.map(v => `
                                        <a href="${v.ytUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-white hover:bg-maroon-700 hover:text-white text-terracotta-900 border border-terracotta-300 font-semibold transition-colors">
                                            Video ${v.num} &nearr;
                                        </a>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    `;

                case 'game':
                    return `
                        <div class="space-y-6">
                            <!-- Kartu Utama Wayground Quiz -->
                            <div class="bg-gradient-to-br from-maroon-800 via-maroon-700 to-terracotta-800 rounded-3xl p-6 sm:p-8 text-white shadow-tactile flex flex-col md:flex-row items-center justify-between gap-6">
                                <div class="space-y-2 text-center md:text-left">
                                    <span class="inline-block px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider text-maroon-100">
                                        Kuis Interaktif Utama &bull; Wayground
                                    </span>
                                    <h4 class="font-serif text-2xl sm:text-3xl font-bold">Arena Latihan Soal HPV &amp; Imunitas</h4>
                                    <p class="text-xs sm:text-sm text-terracotta-100 max-w-xl leading-relaxed">
                                        Uji penguasaan konsep biologi virus HPV, mekanisme vaksinasi, serta analisis kasus sosiosaintifik melalui kuis interaktif di platform Wayground.
                                    </p>
                                </div>
                                <a href="https://wayground.com/activity/admin/quiz/6b0fa7117e59cf8d265b312b/edit" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-2.5 bg-terracotta-50 hover:bg-white text-maroon-800 font-bold text-sm sm:text-base px-6 py-4 rounded-2xl shadow-lg transition-transform hover:scale-[1.03]">
                                    <span>Mainkan Kuis Wayground</span>
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                                </a>
                            </div>

                            <!-- Mini-Game Cek Fakta vs Mitos HPV -->
                            <div class="bg-white border border-terracotta-200 rounded-3xl p-5 sm:p-7 space-y-4">
                                <div class="flex flex-wrap items-center justify-between gap-2 border-b border-terracotta-100 pb-4">
                                    <div>
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-maroon-700">Mini-Game Pemanasan</span>
                                        <h4 class="font-serif text-xl font-bold text-terracotta-900">Cek Fakta vs Mitos Seputar HPV</h4>
                                    </div>
                                    <div class="flex items-center gap-3">
                                        <span id="fact-myth-score" class="px-3.5 py-1.5 rounded-xl bg-terracotta-100 text-terracotta-900 text-xs font-bold">
                                            Skor: 0 / 5
                                        </span>
                                        <button onclick="resetFactMythGame()" class="text-xs font-bold text-maroon-700 hover:underline cursor-pointer">
                                            Reset
                                        </button>
                                    </div>
                                </div>

                                <div id="fact-myth-list" class="space-y-3.5"></div>
                            </div>
                        </div>
                    `;

                case 'elkpd':
                    return `
                        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            ${[1, 2, 3].map(group => `
                                <a href="https://canva.link/4uvr03mus33iiiz" target="_blank" rel="noopener noreferrer" aria-label="Buka LKPD Kelompok ${group} di Canva" class="group rounded-3xl border-2 border-terracotta-200 bg-white p-4 sm:p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-maroon-300 hover:shadow-tactile-hover focus-visible:outline focus-visible:outline-3 focus-visible:outline-maroon-500">
                                    <div class="relative mx-auto mb-4 flex h-36 w-36 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-maroon-100 via-terracotta-100 to-white shadow-inner transition-transform duration-300 group-hover:scale-[1.03]">
                                        <img src="${group}.jpg" alt="Foto Kelompok ${group}" class="relative z-0 h-full w-full rounded-[1.75rem] object-cover">
                                        <div class="absolute inset-3 z-10 rounded-[1.25rem] border border-white/90"></div>
                                        <span class="absolute -right-2 -top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-maroon-600 text-lg font-bold text-white shadow-lg">${group}</span>
                                    </div>
                                    <div class="flex items-center justify-center gap-2">
                                        <h4 class="font-serif text-lg sm:text-xl font-bold text-terracotta-900">Kelompok ${group}</h4>
                                        <svg class="h-4 w-4 text-maroon-700 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                                        </svg>
                                    </div>
                                </a>
                            `).join('')}
                        </div>
                    `;

                case 'profil':
                    return `
                        <div class="space-y-5">
                            <div class="flex items-center gap-3 rounded-2xl border border-maroon-200 bg-gradient-to-r from-maroon-50 to-white p-4 sm:p-5">
                                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon-700 text-white">
                                    <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                                    </svg>
                                </span>
                                <div>
                                    <span class="block text-[11px] font-bold uppercase tracking-widest text-maroon-700">Mata Kuliah</span>
                                    <p class="font-serif text-lg font-bold text-terracotta-900">Pembelajaran Biologi Inovatif</p>
                                </div>
                            </div>

                            <div class="space-y-4">
                                <article class="flex gap-4 rounded-2xl border border-terracotta-200 bg-white p-4 sm:p-5 shadow-sm">
                                    <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon-100 font-serif text-lg font-bold text-maroon-800">01</span>
                                    <div class="min-w-0">
                                        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                                            <h4 class="font-serif text-lg sm:text-xl font-bold text-terracotta-900">Cleantha Firjatullah W</h4>
                                            <span class="rounded-full bg-terracotta-100 px-3 py-1 text-[11px] font-bold text-terracotta-800">S-1 • Angkatan 2024</span>
                                        </div>
                                        <p class="text-sm leading-7 text-terracotta-800">
                                            Mahasiswa S-1 Pendidikan Biologi Universitas Negeri Malang angkatan 2024. Dalam pengembangan media pembelajaran ini, Cleantha berperan dalam menyusun dan mengembangkan Lembar Kerja Peserta Didik (LKPD) pada materi DNA. LKPD dirancang sebagai panduan kegiatan pembelajaran yang sistematis untuk membantu peserta didik memahami materi secara lebih terarah dan mendalam.
                                        </p>
                                    </div>
                                </article>

                                <article class="flex gap-4 rounded-2xl border border-terracotta-200 bg-white p-4 sm:p-5 shadow-sm">
                                    <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-terracotta-200 font-serif text-lg font-bold text-terracotta-900">02</span>
                                    <div class="min-w-0">
                                        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                                            <h4 class="font-serif text-lg sm:text-xl font-bold text-terracotta-900">Dewi Aisyah Widiawati</h4>
                                            <span class="rounded-full bg-terracotta-100 px-3 py-1 text-[11px] font-bold text-terracotta-800">S-1 • Angkatan 2024</span>
                                        </div>
                                        <p class="text-sm leading-7 text-terracotta-800">
                                            Mahasiswa S-1 Pendidikan Biologi Universitas Negeri Malang angkatan 2024. Dalam pengembangan media pembelajaran ini, Dewi berperan dalam merancang konsep website, mulai dari menentukan struktur, alur navigasi, hingga tampilan website. Perancangan tersebut bertujuan menghasilkan media pembelajaran digital yang menarik, interaktif, dan mudah digunakan oleh peserta didik.
                                        </p>
                                    </div>
                                </article>

                                <article class="flex gap-4 rounded-2xl border border-terracotta-200 bg-white p-4 sm:p-5 shadow-sm">
                                    <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-maroon-100 font-serif text-lg font-bold text-maroon-800">03</span>
                                    <div class="min-w-0">
                                        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
                                            <h4 class="font-serif text-lg sm:text-xl font-bold text-terracotta-900">Rahel Andini Dwi Sasmita</h4>
                                            <span class="rounded-full bg-terracotta-100 px-3 py-1 text-[11px] font-bold text-terracotta-800">S-1 • Angkatan 2024</span>
                                        </div>
                                        <p class="text-sm leading-7 text-terracotta-800">
                                            Mahasiswa S-1 Pendidikan Biologi Universitas Negeri Malang angkatan 2024. Dalam pengembangan media pembelajaran ini, Rahel berperan dalam mencari, menyeleksi, dan mengumpulkan materi serta video pembelajaran yang relevan dengan topik DNA. Sumber belajar tersebut dipilih untuk mendukung penyampaian materi agar lebih jelas, menarik, dan mudah dipahami oleh peserta didik.
                                        </p>
                                    </div>
                                </article>
                            </div>
                        </div>
                    `;
            }
        }

        // ---------------------------------------------------------------------
        // FUNGSI INTERAKTIF DI DALAM POP-UP GLOSARIUM
        // ---------------------------------------------------------------------
        let currentGlosCat = 'Semua';

        function selectGlossaryCat(cat) {
            currentGlosCat = cat;
            document.querySelectorAll('.glos-cat-btn').forEach(btn => {
                if (btn.dataset.cat === cat) {
                    btn.className = 'glos-cat-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-maroon-700 text-white cursor-pointer';
                } else {
                    btn.className = 'glos-cat-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-terracotta-100 text-terracotta-800 hover:bg-terracotta-200 cursor-pointer';
                }
            });
            handleGlossaryFilter();
        }

        function handleGlossaryFilter() {
            const inputEl = document.getElementById('glos-search-input');
            const query = inputEl ? inputEl.value.toLowerCase().trim() : '';
            renderGlossaryCards(currentGlosCat, query);
        }

        function renderGlossaryCards(category, query) {
            const container = document.getElementById('glos-cards-container');
            if (!container) return;

            const filtered = glossaryTerms.filter(item => {
                const matchCat = category === 'Semua' || item.cat === category;
                const matchText = item.term.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
                return matchCat && matchText;
            });

            if (filtered.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full text-center py-10 bg-white border border-dashed border-terracotta-300 rounded-2xl">
                        <p class="font-serif font-bold text-base text-terracotta-900">Istilah tidak ditemukan</p>
                        <p class="text-xs text-terracotta-700 mt-1">Coba kata kunci lain atau pilih kategori "Semua".</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = filtered.map(item => `
                <div class="bg-white border border-terracotta-200 hover:border-maroon-300 rounded-2xl p-4 sm:p-5 transition-colors">
                    <div class="flex items-start justify-between gap-2 mb-1.5">
                        <h5 class="font-serif font-bold text-base text-maroon-900 leading-snug">${item.term}</h5>
                        <span class="shrink-0 px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                            item.cat === 'Virologi' ? 'bg-maroon-100 text-maroon-800' :
                            item.cat === 'Imunologi' ? 'bg-terracotta-200 text-terracotta-900' :
                            'bg-amber-100 text-amber-900'
                        }">${item.cat}</span>
                    </div>
                    <p class="text-xs sm:text-sm text-terracotta-800 leading-relaxed">${item.desc}</p>
                </div>
            `).join('');
        }

        // ---------------------------------------------------------------------
        // FUNGSI INTERAKTIF DI DALAM POP-UP VIDEO PEMBELAJARAN
        // ---------------------------------------------------------------------
        function switchVideoPlayer(index) {
            const selected = videoItems[index];
            if (!selected) return;

            videoItems.forEach((_, idx) => {
                const tab = document.getElementById(`vid-tab-${idx}`);
                if (!tab) return;
                if (idx === index) {
                    tab.className = 'p-3.5 rounded-2xl border text-left transition-all cursor-pointer bg-maroon-700 text-white border-maroon-700 shadow-sm';
                } else {
                    tab.className = 'p-3.5 rounded-2xl border text-left transition-all cursor-pointer bg-white text-terracotta-900 border-terracotta-200 hover:bg-terracotta-100';
                }
            });

            document.getElementById('active-video-title').textContent = selected.title;
            document.getElementById('active-video-desc').textContent = selected.desc;
            document.getElementById('active-video-link').href = selected.ytUrl;
            document.getElementById('active-video-iframe').src = selected.embedUrl;
        }

        // ---------------------------------------------------------------------
        // FUNGSI INTERAKTIF MINI-GAME "CEK FAKTA VS MITOS HPV"
        // ---------------------------------------------------------------------
        function renderFactMythGame() {
            const listEl = document.getElementById('fact-myth-list');
            const scoreEl = document.getElementById('fact-myth-score');
            if (!listEl) return;

            let score = 0;
            factMythStatements.forEach((item, idx) => {
                if (userFactAnswers[idx] === item.answer) score++;
            });
            if (scoreEl) scoreEl.textContent = `Skor: ${score} / ${factMythStatements.length}`;

            const answeredAll = Object.keys(userFactAnswers).length === factMythStatements.length;
            const summary = `<div class="p-4 rounded-2xl bg-maroon-700 text-white text-sm leading-relaxed"><strong class="font-serif text-base">Skor akhir: ${score} dari ${factMythStatements.length}.</strong> ${score === factMythStatements.length ? 'Sempurna! Lanjutkan ke kuis Wayground di atas.' : 'Baca lagi penjelasan yang salah, lalu tekan Reset untuk mencoba lagi.'}</div>`;
            listEl.innerHTML = factMythStatements.map((item, idx) => {
                const chosen = userFactAnswers[idx];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === item.answer;

                return `
                    <div class="p-4 rounded-2xl border ${!isAnswered ? 'bg-terracotta-50/70 border-terracotta-200' : isCorrect ? 'bg-emerald-50/80 border-emerald-300' : 'bg-rose-50/80 border-rose-300'} space-y-3">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p class="text-xs sm:text-sm font-medium text-terracotta-900 leading-relaxed">
                                <strong class="text-maroon-800">${idx + 1}.</strong> ${item.statement}
                            </p>
                            <div class="flex items-center gap-2 shrink-0">
                                <button onclick="chooseFactMyth(${idx}, 'FAKTA')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                                    chosen === 'FAKTA'
                                        ? 'bg-maroon-700 text-white border-maroon-700'
                                        : 'bg-white hover:bg-maroon-50 text-terracotta-900 border-terracotta-300'
                                }">FAKTA</button>
                                <button onclick="chooseFactMyth(${idx}, 'MITOS')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                                    chosen === 'MITOS'
                                        ? 'bg-terracotta-800 text-white border-terracotta-800'
                                        : 'bg-white hover:bg-terracotta-100 text-terracotta-900 border-terracotta-300'
                                }">MITOS</button>
                            </div>
                        </div>
                        ${isAnswered ? `
                            <div class="text-xs p-3 rounded-xl ${isCorrect ? 'bg-emerald-100/80 text-emerald-950' : 'bg-rose-100/80 text-rose-950'} leading-relaxed">
                                <strong>${isCorrect ? 'Tepat!' : 'Kurang tepat.'} Pernyataan ini adalah ${item.answer}.</strong> ${item.reason}
                            </div>
                        ` : ''}
                    </div>
                `;
            }).join('') + (answeredAll ? summary : '');
        }

        function chooseFactMyth(idx, choice) {
            userFactAnswers[idx] = choice;
            renderFactMythGame();
        }

        function resetFactMythGame() {
            userFactAnswers = {};
            renderFactMythGame();
            showToast('Mini-game Cek Fakta vs Mitos telah diatur ulang.');
        }

        // ---------------------------------------------------------------------
        // TOAST HELPER
        // ---------------------------------------------------------------------
        let toastTimer;
        function showToast(message) {
            const container = document.getElementById('toast-container');
            const textEl = document.getElementById('toast-text');
            textEl.textContent = message;

            container.classList.remove('hidden');
            requestAnimationFrame(() => {
                container.classList.remove('translate-y-3', 'opacity-0');
            });

            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                container.classList.add('translate-y-3', 'opacity-0');
                setTimeout(() => container.classList.add('hidden'), 300);
            }, 3000);
        }
