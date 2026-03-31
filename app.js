$(document).ready(function() {
    // -- Konfigurasi dan Variabel Global --
    const loadingIndicator = $('#loadingIndicator');
    const dashboard = $('#dashboard');
    const monthTitle = $('#month-title');
    let currentMonth = null;
    let dataRefreshInterval = null;
    let shuffleInstance = null;
    let calendarObj = null;
    let calendarEvents = [];

    const monthlyDataCache = {};

    // --- PENTING: Ganti URL di bawah ini dengan URL foto Anda ---
    const personPhotoUrls = {
        // Contoh:
        // "Nama Lengkap Pegawai": "https://.../link_foto.jpg",
        "Alyesti N Kambalu, A.Md. Stat": "Kak Nini.png",
        "Sukma Maulana, S.Tr.Stat.": "Sukma.png",
        "Anggriani Taroci Ballu, SST": "Kak anggi.png",
        "I Putu Juni Adi Widianata, S.Tr.Stat.": "Jun.png",
        "Prahasta Rizki Waikabakti, S.Tr.Stat": "ka weka.png",
        "Tera Tangkas Kurnialisdya, S.Tr.Stat": "Tera.png",
        "Muhammad Fikram, S.Tr.Stat": "Kak fikramm.png",
        "Serafina M. Roswitha Tampung, SST": "kak oco.png",
        "Heribertus Rivaldi De Lahut, A.Md, Stat": "Ka Dewa.png",
        "Alfhen Bayo, A.Md.Stat": "Kal Alfhen.png",
        "Elsa Dwiteana, S.Tr.Stat": "Elsa.png",
        "Didakus Kanio Tubani, A.Md.Stat": "kak Dodi.png",
        "Adeleida Wilhelmina Mude, SST": "Kak elmy.png",
        "Falentina Ifoni Seran, A.Md.Stat.": "innn.png",
        "Asroben Marsondipia Weni, SP": "Ka As.png",
        "Ita Pata Djarawoli": "om ita.png",
        "Inripati Taopan, A.Md": "Kak Pati.png",
        "Alfira Meilawijaya, S.Tr.Stat.": "Fira.png",
        "Frederik Theedens, SE": "om edii.png",
        "Luthfi Maulidya S.Tr.Stat.": "lutfi.png",
        "Alfrid Cristo Sofronius Luan, A.Md.Stat": "isto.png",
        "Tri Ratna Ningtyas Arumsari, SST": "kak sari.png",
        "Fernando S L Soan": "manusia.jpg",
        "Onike Berth Mori Uma": "manusia.jpg",
        "Sondang Angriani Nahak": "manusia.jpg",
        "Ferdinan Buni Lero": "manusia.jpg",
        "Fransiskus Riamu Rago Wino": "manusia.jpg"

        // Tambahkan nama dan URL pegawai lainnya di sini
    };

    // --- PENTING: Atur URL API dan Spreadsheet untuk setiap bulan ---
    const apiUrls = {
        'Januari': {
            combined: 'https://script.google.com/macros/s/AKfycbxgoQKoF3BbP4wWjuBTMzcy7YXaCulHkWY6SfZ7YFoO6MoCHXyxUl7ccRMicBozJBa1/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1NDxTRIxDKRu3pyfCoM-AcTzAZkTDXZUHI0P4sniN8SM/edit?usp=sharing'
        },
        'Februari': {
            combined: 'https://script.google.com/macros/s/AKfycbw8ZLiLx60Ena4d058sX345OnxTrGRQaPpEoKdPmNhquRXdo6NewhyWDoawr4g-imKF/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1WZh5A1orWl7aNi3eVX7BK0qnfoIsd2gqIRmBPS-8gao/edit?usp=sharing'
        },
        'Maret': {
            combined: 'https://script.google.com/macros/s/AKfycbzSS_5DVdiEkbRYFQZO6bfr3ftlm8qZV55MQPorBbdm5EeiFjsHb6ezJeiYPbcPGspZ/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1ps_-nKBZSahrup2JR11IwI8yciNHRdCO9RFlHeoYVu4/edit?usp=sharing'
        },
        'April': {
            combined: 'https://script.google.com/macros/s/AKfycbwLayaW8pckbO4iFeLq0WZPL0c7qKU4-X7diWz6YAbweomaMJZEfEo7VZbWOF40K090/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1nUhQt6nzkuViOF0qQXGlhwG0-Uajvumh4tvMwujHc_0/edit?usp=sharing'
        },
        'Mei': {
            combined: 'https://script.google.com/macros/s/AKfycbyfwwyVBzV-0yS2EVmT5UsTvUY3tSoNzLDlpDOitPxyuUlcbndPSkMmLlTNsHvb1VVE/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1OdkSmc4gc1tKSk7kedNmb8Ft8Gzwn1sUnuL6wIpTTdA/edit?usp=sharing'
        },
        'Juni': {
            combined: 'https://script.google.com/macros/s/AKfycbySjcX4fzUtHBhd7MhjbeYaWQ2UrXzNM35n-wWaU9iM_iG7Xe8Tdyixsv3mcKIER4a6TQ/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1aNF90l0pUhBODxlWWNUa68Rgr7YPNGITcVSmS6T6XnI/edit?usp=sharing'
        },
        'Juli': {
            combined: 'https://script.google.com/macros/s/AKfycbwzhw7dps7nsrQNwr0yEuZvdZqCxqzC_r8ZhezgyES1EDSAdsWB4aYkxvEiyoBGgtv0/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1JcAQAQUxhp6wSKmMqSRU_aySQakVbL7Pfdo8rryv19I/edit?usp=sharing'
        },
        'Agustus': {
            combined: 'https://script.google.com/macros/s/AKfycbzzjnTFijMUPfCziB2dbPMCD8GnZGkRGXks25Y3V3NHkNwpwFmp6Bd7rzhwIfAx3__ebA/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/17VtINCmdYOdjZCV0C51HlQst_Cl0-22oS1R5TYsQdKw/edit?usp=sharing'
        },
        'September': {
            combined: 'https://script.google.com/macros/s/AKfycbw8ZLiLx60Ena4d058sX345OnxTrGRQaPpEoKdPmNhquRXdo6NewhyWDoawr4g-imKF/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1WZh5A1orWl7aNi3eVX7BK0qnfoIsd2gqIRmBPS-8gao/edit?usp=sharing'
        },
        'Oktober': {
            combined: 'https://script.google.com/macros/s/AKfycbw1w8Yj80XKzCyOOYP32Z4xSDJKdGY4gUTXZD2fUF8BdDZXfI9I_SKf1sH6a-nybpX4rQ/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1iEtkx_aKB5VXO0pGxGyUtZ2YjfYlareHfTP0QSZNJ2o/edit?usp=sharing'
        },
        'November': {
            combined: 'https://script.google.com/macros/s/AKfycbwVmlAFaFgV8Lo9ryeKGY5do6R3r4959yaIfrUBedTfj64dpuO3CvZdJXrLhFixoJBgAA/exec',
            spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/1GXIKohDCrO_jEfVVeSVv5y2tGPxJ4ggItUtHLaLRgwc/edit?usp=sharing'
        },
        'Desember': null
    };

    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const monthGrid = $('.month-grid');
    months.forEach(month => {
        monthGrid.append(`<a href="#" class="month-button" data-month="${month}">${month}</a>`);
    });

    function getCalendarDateForSelectedMonth(monthName) {
        const monthIndex = months.indexOf(monthName);
        const currentYear = new Date().getFullYear();

        if (monthIndex === -1) {
            return `${currentYear}-01-01`;
        }

        return `${currentYear}-${String(monthIndex + 1).padStart(2, '0')}-01`;
    }

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function buildFallbackImageUrl(name) {
        const initial = name && name.length ? name.substring(0, 1) : '?';
        return `https://placehold.co/100x100/EFEFEF/333333?text=${encodeURIComponent(initial)}`;
    }

    // -- Fungsi-Fungsi Utama --
    function showView(viewId) {
        $('.view').removeClass('active');
        $(`#${viewId}`).addClass('active');
    }

    function setActiveSidebar(month) {
        $('.sidebar-menu .nav-item').removeClass('active');
        $('.submenu .nav-item').removeClass('active');

        if (month) {
            $(`.month-link[data-month="${month}"]`).closest('.nav-item').addClass('active');
            $('#nav-bulan-kerja').addClass('active');
        }
    }

    // -- Helper: Generate Color from String --
    function stringToColor(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
        return '#' + '00000'.substring(0, 6 - c.length) + c;
    }

    function updateCalendar(response) {
        const calendarData = response['Dashboard kalender'];
        calendarEvents = [];

        if (calendarData && Array.isArray(calendarData) && calendarData.length >= 2) {
            const startRow = calendarData[0];
            const endRow = calendarData[1];

            Object.keys(startRow).forEach(key => {
                const startDateStr = startRow[key];
                const endDateStr = endRow[key];

                if (startDateStr) {
                    const startDate = new Date(startDateStr);
                    const endDate = endDateStr ? new Date(endDateStr) : new Date(startDate);

                    if (!isNaN(startDate.getTime())) {
                        startDate.setDate(startDate.getDate() + 1);

                        if (!isNaN(endDate.getTime())) {
                            endDate.setDate(endDate.getDate() + 2);
                        }

                        calendarEvents.push({
                            title: key,
                            start: startDate.toISOString().split('T')[0],
                            end: endDate.toISOString().split('T')[0],
                            color: stringToColor(key),
                            allDay: true
                        });
                    }
                }
            });
        }

        if (calendarEvents.length > 0) {
            $('#btn-show-calendar').show();
            if (calendarObj) {
                calendarObj.removeAllEvents();
                calendarObj.addEventSource(calendarEvents);
            }
        } else {
            $('#btn-show-calendar').hide();
        }
    }

    function processAndRenderDashboard(response, month) {
        loadingIndicator.hide();
        if (!response || !response['Dashboard rincian']) {
            loadingIndicator.html(`<p>Format data tidak sesuai untuk bulan ${month}.</p>`).show();
            return;
        }

        dashboard.empty();

        const detailsData = response['Dashboard rincian'];
        const allPeopleKeys = detailsData.reduce((keys, row) => (row ? keys.concat(Object.keys(row)) : keys), []);
        const uniquePeopleKeys = [...new Set(allPeopleKeys)];

        uniquePeopleKeys.forEach(personName => {
            if (!personName) return;

            const photoUrl = personPhotoUrls[personName] || buildFallbackImageUrl(personName);

            const cardElement = $(`
                <div class="profile-card" data-bobot="0">
                    <div class="card-content">
                        <div class="profile-img-container">
                            <img>
                        </div>
                        <div class="profile-bobot">...</div>
                        <div class="profile-name"></div>
                    </div>
                </div>`);

            cardElement.attr('data-person-name', personName);
            cardElement.find('.profile-name').text(personName);

            const imgElement = cardElement.find('img');
            imgElement.attr('src', photoUrl);
            imgElement.attr('alt', `Foto ${personName}`);
            imgElement.on('error', function() {
                this.onerror = null;
                this.src = buildFallbackImageUrl(personName);
            });

            cardElement.data('full-dataset', detailsData);
            dashboard.append(cardElement);
        });

        shuffleInstance = new Shuffle(document.getElementById('dashboard'), {
            itemSelector: '.profile-card',
            sizer: null,
            gutterWidth: 25
        });

        const searchText = $('#search-input').val().toLowerCase();
        if (searchText) {
            shuffleInstance.filter(function(element) {
                const title = $(element).data('person-name').toLowerCase();
                return title.indexOf(searchText) !== -1;
            });
        }

        const sortValue = $('#sort-select').val();
        if (sortValue) {
            $('#sort-select').trigger('change');
        }

        updateCalendar(response);
        updateBobotAndStatus(response);
    }

    function refreshDashboardData(month) {
        const urls = apiUrls[month];
        if (!urls || !urls.combined) return;

        $.ajax({
            url: urls.combined,
            method: 'GET',
            dataType: 'json',
            success: function(response) {
                if (month !== currentMonth) {
                    console.log(`Background refresh for ${month} ignored, current view is ${currentMonth}.`);
                    return;
                }
                if (!response) return;
                monthlyDataCache[month] = response;
                updateBobotAndStatus(response);
                updateCalendar(response);
                $('.profile-card').each(function() {
                    $(this).data('full-dataset', response['Dashboard rincian']);
                });
            },
            error: function(jqXHR, textStatus, errorThrown) {
                console.error('Gagal menyegarkan data.', { status: textStatus, error: errorThrown });
            }
        });
    }

    function loadInitialDashboard(month) {
        if (shuffleInstance) {
            shuffleInstance.destroy();
            shuffleInstance = null;
        }
        dashboard.empty();
        $('#summary-section').hide();

        if (monthlyDataCache[month]) {
            processAndRenderDashboard(monthlyDataCache[month], month);
            return;
        }

        const monthConfig = apiUrls[month];
        if (!monthConfig || !monthConfig.combined) {
            loadingIndicator.html(`<div class="alert alert-warning">Data untuk bulan ${month} belum tersedia.</div>`).show();
            return;
        }

        loadingIndicator.html('<p>Memuat data...</p>').show();

        $.ajax({
            url: monthConfig.combined,
            method: 'GET',
            dataType: 'json',
            success: function(response) {
                if (month !== currentMonth) {
                    console.log(`Data for ${month} received, but user switched to ${currentMonth}. Ignoring.`);
                    return;
                }
                monthlyDataCache[month] = response;
                processAndRenderDashboard(response, month);
            },
            error: function() {
                loadingIndicator.html('<p>Gagal memuat data.</p>').show();
            }
        });
    }

    function updateBobotAndStatus(responseData) {
        const numbersData = responseData['Dashboard_angka bobot'];
        const warningData = responseData['Dashboard_warning'];

        if (Array.isArray(numbersData) && numbersData.length > 0) {
            const numbersObject = numbersData[0];
            const averageKey = Object.keys(numbersObject).find(k => k.toLowerCase().includes('rata-rata'));
            if (averageKey) {
                $('#average-value').text(parseFloat(numbersObject[averageKey]).toFixed(2));
                $('#summary-section').show();
            }

            const warningsObject = (Array.isArray(warningData) && warningData.length > 0) ? warningData[0] : {};

            $('.profile-card').each(function() {
                const card = $(this);
                const personName = card.data('person-name').trim();
                const bobotValue = numbersObject[personName];
                const warningValue = warningsObject[personName];

                let status = '';
                if (typeof warningValue !== 'undefined') {
                    const numericWarnValue = parseFloat(warningValue);
                    if (numericWarnValue > 10) status = 'warning';
                    else if (numericWarnValue >= 0 && numericWarnValue <= 10) status = 'caution';
                }

                let numericBobot = 0;
                if (typeof bobotValue !== 'undefined' && !isNaN(parseFloat(bobotValue))) {
                    numericBobot = parseFloat(bobotValue);
                }

                card.find('.profile-bobot').text(numericBobot.toFixed(2));
                card.attr('data-bobot', numericBobot);
                card.find('.profile-img-container').removeClass('warning caution').addClass(status);
            });

            $('#sort-select').trigger('change');
        }
    }

    function handleMonthSelection(month) {
        if (dataRefreshInterval) clearInterval(dataRefreshInterval);
        currentMonth = month;
        setActiveSidebar(month);
        showView('dashboard-view');
        monthTitle.text(month);

        const monthConfig = apiUrls[month];
        const spreadsheetLink = $('#spreadsheet-link');
        if (monthConfig && monthConfig.spreadsheetUrl) {
            spreadsheetLink.attr('href', monthConfig.spreadsheetUrl).show();
        } else {
            spreadsheetLink.hide();
        }

        loadInitialDashboard(month);

        if (monthConfig && monthConfig.combined) {
            dataRefreshInterval = setInterval(() => refreshDashboardData(month), 10000);
        }
    }

    // --- Event Listeners ---
    $('#nav-beranda a, #nav-about a').on('click', function(e) {
        e.preventDefault();
        if (dataRefreshInterval) clearInterval(dataRefreshInterval);
        const viewTarget = $(this).parent().is('#nav-beranda') ? 'beranda-view' : 'about-view';
        showView(viewTarget);
        $('.sidebar-menu .nav-item').removeClass('active');
        $(this).parent().addClass('active');
    });

    $('.month-link, .month-button').on('click', function(e) {
        e.preventDefault();
        handleMonthSelection($(this).data('month'));
    });

    $('#detailModal').on('click', '.accordion-header', function() {
        if ($(this).siblings('.accordion-content').length) {
            $(this).closest('.accordion-item').toggleClass('open');
        }
    });

    dashboard.on('click', '.profile-card', function() {
        const card = $(this);
        const imgContainer = card.find('.profile-img-container');
        const modalElement = document.getElementById('detailModal');

        if (imgContainer.hasClass('is-loading')) return;
        imgContainer.addClass('is-loading');

        const selectedPersonName = card.data('person-name');
        const fullDataset = card.data('full-dataset');
        $('#modalProfileName').text(selectedPersonName);
        const modalList = $('#modalDataList');
        modalList.empty();

        const personDataBlocks = fullDataset
            .map(row => row && row.hasOwnProperty(selectedPersonName) ? String(row[selectedPersonName]).trim() : null)
            .filter(cellValue => cellValue && cellValue !== '#N/A');

        if (personDataBlocks.length > 0) {
            personDataBlocks.forEach(block => {
                const lines = block.split('\n').map(line => line.trim()).filter(line => line);
                if (lines.length === 0) return;

                const headerText = escapeHtml(lines[0]);
                const contentText = lines.slice(1).map(escapeHtml).join('<br>');

                const accordionHtml = `
                    <li class="accordion-item">
                        <div class="accordion-header">
                            <span>${headerText}</span>
                            ${contentText ? '<i class="bi bi-chevron-down"></i>' : ''}
                        </div>
                        ${contentText ? `
                        <div class="accordion-content">
                            <span>${contentText}</span>
                        </div>` : ''}
                    </li>
                `;
                modalList.append(accordionHtml);
            });

            if (modalList.children().length === 0) {
                modalList.append('<li><span>Tidak ada data rincian untuk ditampilkan.</span></li>');
            }
        } else {
            modalList.append('<li><span>Tidak ada data rincian untuk ditampilkan.</span></li>');
        }

        setTimeout(() => {
            new bootstrap.Modal(modalElement).show();
        }, 400);

        $(modalElement).one('hidden.bs.modal', () => imgContainer.removeClass('is-loading'));
    });

    // --- Search & Sort Logic ---
    $('#search-input').on('keyup', function() {
        const searchText = $(this).val().toLowerCase();
        if (shuffleInstance) {
            shuffleInstance.filter(function(element) {
                const title = $(element).data('person-name').toLowerCase();
                return title.indexOf(searchText) !== -1;
            });
        }
    });

    $('#sort-select').on('change', function() {
        if (!shuffleInstance) return;
        const sortValue = $(this).val();
        let options = {};

        if (sortValue === 'bobot-desc') {
            options = { by: element => parseFloat(element.getAttribute('data-bobot')), reverse: true };
        } else if (sortValue === 'bobot-asc') {
            options = { by: element => parseFloat(element.getAttribute('data-bobot')), reverse: false };
        } else if (sortValue === 'name-asc') {
            options = { by: element => element.getAttribute('data-person-name').toLowerCase(), reverse: false };
        }

        shuffleInstance.sort(options);
    });

    // --- Calendar Button Logic ---
    $('#btn-show-calendar').on('click', function() {
        const calendarModal = new bootstrap.Modal(document.getElementById('calendarModal'));
        calendarModal.show();

        $('#calendarModal').one('shown.bs.modal', function() {
            const targetMonthDate = getCalendarDateForSelectedMonth(currentMonth);
            const searchText = $('#search-input').val().toLowerCase();
            let displayEvents = calendarEvents;

            if (searchText) {
                displayEvents = calendarEvents.filter(event => event.title.toLowerCase().includes(searchText));
            }

            if (!calendarObj) {
                const calendarEl = document.getElementById('calendar');
                calendarObj = new FullCalendar.Calendar(calendarEl, {
                    initialView: 'dayGridMonth',
                    initialDate: targetMonthDate,
                    locale: 'id',
                    dayMaxEvents: 3,
                    headerToolbar: {
                        left: 'prev,next today',
                        center: 'title',
                        right: 'dayGridMonth,listMonth'
                    },
                    events: displayEvents,
                    eventClick: function(info) {
                        $('#eventModalTitle').text(info.event.title);
                        const dateStr = `${info.event.start.toLocaleDateString('id-ID')} s.d ${info.event.end ? new Date(info.event.end.getTime() - 86400000).toLocaleDateString('id-ID') : info.event.start.toLocaleDateString('id-ID')}`;
                        $('#eventModalDate').text(dateStr);
                        const eventModal = new bootstrap.Modal(document.getElementById('calendarEventModal'));
                        eventModal.show();
                    }
                });
                calendarObj.render();
            } else {
                calendarObj.removeAllEvents();
                calendarObj.addEventSource(displayEvents);
                calendarObj.gotoDate(targetMonthDate);
                calendarObj.render();
            }
        });
    });

    // --- Mobile Sidebar Logic ---
    $('.sidebar-toggle, .sidebar-overlay').on('click', () => $('body').toggleClass('sidebar-open'));
    $('.sidebar-menu a').on('click', () => {
        if ($(window).width() <= 992) {
            $('body').removeClass('sidebar-open');
        }
    });

    // -- Inisialisasi Aplikasi --
    showView('beranda-view');
});
