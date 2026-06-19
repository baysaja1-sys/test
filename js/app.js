/**
 * Dashboard Fulfillment Endstate - Main Application
 * ================================================
 */

class DashboardApp {
    constructor() {
        this.data = null;
        this.stoData = [];
        this.amcrewData = [];
        this.totals = {};
        this.charts = {};
        this.sortColumn = null;
        this.sortDirection = 'desc';
        this.searchQuery = '';

        this.init();
    }

    async init() {
        this.showLoading('Memuat data...');
        try {
            await this.loadData();
            this.renderStats();
            this.renderTable();
            this.renderFooter();
            this.initCharts();
            this.setupEventListeners();
            this.hideLoading();
        } catch (err) {
            console.error('Init error:', err);
            this.showToast('Gagal memuat data: ' + err.message, 'error');
            this.hideLoading();
        }
    }

    async loadData() {
        try {
            const response = await fetch('data/data.json');
            if (!response.ok) throw new Error('Data tidak ditemukan');
            this.data = await response.json();
        } catch (err) {
            console.log('Using embedded fallback data');
            this.data = this.getEmbeddedData();
        }

        this.stoData = this.data.sto_summary || [];
        this.amcrewData = this.data.amcrew_summary || [];
        this.totals = this.data.totals || {};
    }

    getEmbeddedData() {
        return {"sto_summary":[{"Service_Area":"BIN","HSA":"HAERUDIN","OSA":"AMCREW_BIN_18","MANJA_EXP":332,"MANJA":24,"MANJA_HPLUS":3,"NON_MANJA":0,"Total_PI":359,"CONTWORK":303,"CANCLWORK":30,"WORKFAIL":12,"STARTWORK":8,"COMPLETE":3,"Total_Inprogress":356,"PS_HI":283,"RE_HI":49,"PS_RE_PCT":78.83,"Outlook_PS":27,"Outlook_PS_RE_PCT":7.52,"MTD_PS":359,"MTD_RE":332,"MTD_PS_RE_PCT":108.13,"JML_TEKNISI":18,"TEKNIS_PER_RE":0.37,"TEKNIS_PER_PS":0.06},{"Service_Area":"CID","HSA":"LAODE M HELMI A","OSA":"AMCREW_CID_2","MANJA_EXP":132,"MANJA":9,"MANJA_HPLUS":0,"NON_MANJA":0,"Total_PI":141,"CONTWORK":132,"CANCLWORK":2,"WORKFAIL":5,"STARTWORK":1,"COMPLETE":1,"Total_Inprogress":141,"PS_HI":117,"RE_HI":7,"PS_RE_PCT":82.98,"Outlook_PS":9,"Outlook_PS_RE_PCT":6.38,"MTD_PS":141,"MTD_RE":124,"MTD_PS_RE_PCT":113.71,"JML_TEKNISI":14,"TEKNIS_PER_RE":2.0,"TEKNIS_PER_PS":0.12},{"Service_Area":"CPE","HSA":"AGUS RUMANTO","OSA":"AMCREW_CPE_8","MANJA_EXP":203,"MANJA":10,"MANJA_HPLUS":4,"NON_MANJA":0,"Total_PI":217,"CONTWORK":187,"CANCLWORK":14,"WORKFAIL":10,"STARTWORK":4,"COMPLETE":2,"Total_Inprogress":217,"PS_HI":171,"RE_HI":26,"PS_RE_PCT":78.8,"Outlook_PS":14,"Outlook_PS_RE_PCT":6.45,"MTD_PS":217,"MTD_RE":197,"MTD_PS_RE_PCT":110.15,"JML_TEKNISI":10,"TEKNIS_PER_RE":0.38,"TEKNIS_PER_PS":0.06},{"Service_Area":"CPP","HSA":"RUDI RUDIANSYAH","OSA":"AMCREW_CPP_3","MANJA_EXP":234,"MANJA":16,"MANJA_HPLUS":1,"NON_MANJA":0,"Total_PI":251,"CONTWORK":205,"CANCLWORK":25,"WORKFAIL":15,"STARTWORK":5,"COMPLETE":1,"Total_Inprogress":251,"PS_HI":188,"RE_HI":40,"PS_RE_PCT":74.9,"Outlook_PS":17,"Outlook_PS_RE_PCT":6.77,"MTD_PS":251,"MTD_RE":228,"MTD_PS_RE_PCT":110.09,"JML_TEKNISI":19,"TEKNIS_PER_RE":0.47,"TEKNIS_PER_PS":0.1},{"Service_Area":"CWA","HSA":"DWI BUDI A","OSA":"AMCREW_CWA_5","MANJA_EXP":138,"MANJA":5,"MANJA_HPLUS":1,"NON_MANJA":0,"Total_PI":144,"CONTWORK":128,"CANCLWORK":11,"WORKFAIL":4,"STARTWORK":1,"COMPLETE":0,"Total_Inprogress":144,"PS_HI":119,"RE_HI":15,"PS_RE_PCT":82.64,"Outlook_PS":6,"Outlook_PS_RE_PCT":4.17,"MTD_PS":144,"MTD_RE":134,"MTD_PS_RE_PCT":107.46,"JML_TEKNISI":12,"TEKNIS_PER_RE":0.8,"TEKNIS_PER_PS":0.1},{"Service_Area":"GAN","HSA":"AHMAD FAJAR","OSA":"AMCREW_GAN_3","MANJA_EXP":204,"MANJA":7,"MANJA_HPLUS":2,"NON_MANJA":0,"Total_PI":213,"CONTWORK":179,"CANCLWORK":23,"WORKFAIL":5,"STARTWORK":4,"COMPLETE":2,"Total_Inprogress":213,"PS_HI":166,"RE_HI":32,"PS_RE_PCT":77.93,"Outlook_PS":9,"Outlook_PS_RE_PCT":4.23,"MTD_PS":213,"MTD_RE":198,"MTD_PS_RE_PCT":107.58,"JML_TEKNISI":22,"TEKNIS_PER_RE":0.69,"TEKNIS_PER_PS":0.13},{"Service_Area":"GBC","HSA":"JAHRI","OSA":"AMCREW_GBC_1","MANJA_EXP":116,"MANJA":13,"MANJA_HPLUS":0,"NON_MANJA":0,"Total_PI":129,"CONTWORK":94,"CANCLWORK":28,"WORKFAIL":1,"STARTWORK":3,"COMPLETE":2,"Total_Inprogress":128,"PS_HI":86,"RE_HI":27,"PS_RE_PCT":66.67,"Outlook_PS":13,"Outlook_PS_RE_PCT":10.08,"MTD_PS":129,"MTD_RE":113,"MTD_PS_RE_PCT":114.16,"JML_TEKNISI":10,"TEKNIS_PER_RE":0.37,"TEKNIS_PER_PS":0.12},{"Service_Area":"GBI","HSA":"RISANG ADHI SASONGKO","OSA":"AMCREW_GBI_1","MANJA_EXP":57,"MANJA":7,"MANJA_HPLUS":0,"NON_MANJA":0,"Total_PI":64,"CONTWORK":35,"CANCLWORK":23,"WORKFAIL":6,"STARTWORK":0,"COMPLETE":0,"Total_Inprogress":64,"PS_HI":32,"RE_HI":26,"PS_RE_PCT":50.0,"Outlook_PS":7,"Outlook_PS_RE_PCT":10.94,"MTD_PS":64,"MTD_RE":58,"MTD_PS_RE_PCT":110.34,"JML_TEKNISI":5,"TEKNIS_PER_RE":0.19,"TEKNIS_PER_PS":0.16},{"Service_Area":"JAG","HSA":"ADIN","OSA":"AMCREW_JAG_2","MANJA_EXP":242,"MANJA":9,"MANJA_HPLUS":1,"NON_MANJA":0,"Total_PI":252,"CONTWORK":217,"CANCLWORK":21,"WORKFAIL":11,"STARTWORK":2,"COMPLETE":1,"Total_Inprogress":252,"PS_HI":194,"RE_HI":39,"PS_RE_PCT":76.98,"Outlook_PS":10,"Outlook_PS_RE_PCT":3.97,"MTD_PS":252,"MTD_RE":233,"MTD_PS_RE_PCT":108.15,"JML_TEKNISI":16,"TEKNIS_PER_RE":0.41,"TEKNIS_PER_PS":0.08},{"Service_Area":"JTN","HSA":"RENDI","OSA":"AMCREW_JTN_2","MANJA_EXP":139,"MANJA":9,"MANJA_HPLUS":1,"NON_MANJA":0,"Total_PI":149,"CONTWORK":132,"CANCLWORK":2,"WORKFAIL":6,"STARTWORK":5,"COMPLETE":4,"Total_Inprogress":149,"PS_HI":124,"RE_HI":15,"PS_RE_PCT":83.22,"Outlook_PS":10,"Outlook_PS_RE_PCT":6.71,"MTD_PS":149,"MTD_RE":139,"MTD_PS_RE_PCT":107.19,"JML_TEKNISI":19,"TEKNIS_PER_RE":1.27,"TEKNIS_PER_PS":0.15},{"Service_Area":"KAL","HSA":"DEDI YUNUS","OSA":"AMCREW_KAL_1","MANJA_EXP":194,"MANJA":19,"MANJA_HPLUS":3,"NON_MANJA":0,"Total_PI":216,"CONTWORK":175,"CANCLWORK":20,"WORKFAIL":14,"STARTWORK":5,"COMPLETE":1,"Total_Inprogress":215,"PS_HI":156,"RE_HI":28,"PS_RE_PCT":72.22,"Outlook_PS":22,"Outlook_PS_RE_PCT":10.19,"MTD_PS":216,"MTD_RE":184,"MTD_PS_RE_PCT":117.39,"JML_TEKNISI":12,"TEKNIS_PER_RE":0.43,"TEKNIS_PER_PS":0.08},{"Service_Area":"KBY","HSA":"RAYYAN FADLI ABDILHAQ","OSA":"AMCREW_KBY_16","MANJA_EXP":224,"MANJA":12,"MANJA_HPLUS":4,"NON_MANJA":1,"Total_PI":241,"CONTWORK":198,"CANCLWORK":13,"WORKFAIL":19,"STARTWORK":8,"COMPLETE":3,"Total_Inprogress":241,"PS_HI":193,"RE_HI":36,"PS_RE_PCT":80.08,"Outlook_PS":16,"Outlook_PS_RE_PCT":6.64,"MTD_PS":241,"MTD_RE":229,"MTD_PS_RE_PCT":105.24,"JML_TEKNISI":20,"TEKNIS_PER_RE":0.56,"TEKNIS_PER_PS":0.1},{"Service_Area":"KLD","HSA":"BUDI SETIAWAN","OSA":"AMCREW_KLD_4","MANJA_EXP":119,"MANJA":4,"MANJA_HPLUS":0,"NON_MANJA":0,"Total_PI":123,"CONTWORK":101,"CANCLWORK":17,"WORKFAIL":3,"STARTWORK":2,"COMPLETE":0,"Total_Inprogress":123,"PS_HI":93,"RE_HI":21,"PS_RE_PCT":75.61,"Outlook_PS":4,"Outlook_PS_RE_PCT":3.25,"MTD_PS":123,"MTD_RE":114,"MTD_PS_RE_PCT":107.89,"JML_TEKNISI":13,"TEKNIS_PER_RE":0.62,"TEKNIS_PER_PS":0.14},{"Service_Area":"KMG","HSA":"ADIT TIA PERMAEDI","OSA":"AMCREW_KMG_1","MANJA_EXP":70,"MANJA":4,"MANJA_HPLUS":2,"NON_MANJA":0,"Total_PI":76,"CONTWORK":66,"CANCLWORK":2,"WORKFAIL":6,"STARTWORK":1,"COMPLETE":1,"Total_Inprogress":76,"PS_HI":62,"RE_HI":10,"PS_RE_PCT":81.58,"Outlook_PS":6,"Outlook_PS_RE_PCT":7.89,"MTD_PS":76,"MTD_RE":72,"MTD_PS_RE_PCT":105.56,"JML_TEKNISI":6,"TEKNIS_PER_RE":0.6,"TEKNIS_PER_PS":0.1},{"Service_Area":"KMY","HSA":"MUHAMMAD RIFI","OSA":"AMCREW_KMY_1","MANJA_EXP":30,"MANJA":0,"MANJA_HPLUS":0,"NON_MANJA":0,"Total_PI":30,"CONTWORK":21,"CANCLWORK":6,"WORKFAIL":3,"STARTWORK":0,"COMPLETE":0,"Total_Inprogress":30,"PS_HI":20,"RE_HI":9,"PS_RE_PCT":66.67,"Outlook_PS":0,"Outlook_PS_RE_PCT":0.0,"MTD_PS":30,"MTD_RE":29,"MTD_PS_RE_PCT":103.45,"JML_TEKNISI":7,"TEKNIS_PER_RE":0.78,"TEKNIS_PER_PS":0.35},{"Service_Area":"KRG","HSA":"RUDI SANTOSO","OSA":"AMCREW_KRG_6","MANJA_EXP":245,"MANJA":9,"MANJA_HPLUS":2,"NON_MANJA":0,"Total_PI":256,"CONTWORK":211,"CANCLWORK":26,"WORKFAIL":10,"STARTWORK":3,"COMPLETE":6,"Total_Inprogress":256,"PS_HI":197,"RE_HI":43,"PS_RE_PCT":76.95,"Outlook_PS":11,"Outlook_PS_RE_PCT":4.3,"MTD_PS":256,"MTD_RE":240,"MTD_PS_RE_PCT":106.67,"JML_TEKNISI":26,"TEKNIS_PER_RE":0.6,"TEKNIS_PER_PS":0.13},{"Service_Area":"PDK","HSA":"IMAM SAFI'I","OSA":"AMCREW_PDK_2","MANJA_EXP":90,"MANJA":9,"MANJA_HPLUS":2,"NON_MANJA":0,"Total_PI":101,"CONTWORK":76,"CANCLWORK":12,"WORKFAIL":10,"STARTWORK":2,"COMPLETE":0,"Total_Inprogress":100,"PS_HI":61,"RE_HI":25,"PS_RE_PCT":60.4,"Outlook_PS":11,"Outlook_PS_RE_PCT":10.89,"MTD_PS":101,"MTD_RE":86,"MTD_PS_RE_PCT":117.44,"JML_TEKNISI":6,"TEKNIS_PER_RE":0.24,"TEKNIS_PER_PS":0.1},{"Service_Area":"PGB","HSA":"SATRIA SOLEHAN","OSA":"AMCREW_PGB_1","MANJA_EXP":135,"MANJA":8,"MANJA_HPLUS":1,"NON_MANJA":0,"Total_PI":144,"CONTWORK":110,"CANCLWORK":23,"WORKFAIL":6,"STARTWORK":3,"COMPLETE":2,"Total_Inprogress":144,"PS_HI":100,"RE_HI":28,"PS_RE_PCT":69.44,"Outlook_PS":9,"Outlook_PS_RE_PCT":6.25,"MTD_PS":144,"MTD_RE":128,"MTD_PS_RE_PCT":112.5,"JML_TEKNISI":9,"TEKNIS_PER_RE":0.32,"TEKNIS_PER_PS":0.09},{"Service_Area":"PGG","HSA":"SANDI PRALIYADI","OSA":"AMCREW_PGG_3","MANJA_EXP":186,"MANJA":10,"MANJA_HPLUS":0,"NON_MANJA":0,"Total_PI":196,"CONTWORK":157,"CANCLWORK":17,"WORKFAIL":14,"STARTWORK":3,"COMPLETE":4,"Total_Inprogress":195,"PS_HI":140,"RE_HI":39,"PS_RE_PCT":71.43,"Outlook_PS":10,"Outlook_PS_RE_PCT":5.1,"MTD_PS":196,"MTD_RE":179,"MTD_PS_RE_PCT":109.5,"JML_TEKNISI":11,"TEKNIS_PER_RE":0.28,"TEKNIS_PER_PS":0.08},{"Service_Area":"PSM","HSA":"KAMALI","OSA":"AMCREW_PSM_5","MANJA_EXP":200,"MANJA":14,"MANJA_HPLUS":2,"NON_MANJA":1,"Total_PI":217,"CONTWORK":188,"CANCLWORK":13,"WORKFAIL":6,"STARTWORK":7,"COMPLETE":3,"Total_Inprogress":217,"PS_HI":170,"RE_HI":29,"PS_RE_PCT":78.34,"Outlook_PS":16,"Outlook_PS_RE_PCT":7.37,"MTD_PS":217,"MTD_RE":199,"MTD_PS_RE_PCT":109.05,"JML_TEKNISI":14,"TEKNIS_PER_RE":0.48,"TEKNIS_PER_PS":0.08},{"Service_Area":"PSR","HSA":"CAHYA GUMELAR","OSA":"AMCREW_PSR_8","MANJA_EXP":115,"MANJA":3,"MANJA_HPLUS":1,"NON_MANJA":0,"Total_PI":119,"CONTWORK":98,"CANCLWORK":15,"WORKFAIL":4,"STARTWORK":2,"COMPLETE":0,"Total_Inprogress":119,"PS_HI":92,"RE_HI":18,"PS_RE_PCT":77.31,"Outlook_PS":4,"Outlook_PS_RE_PCT":3.36,"MTD_PS":119,"MTD_RE":110,"MTD_PS_RE_PCT":108.18,"JML_TEKNISI":12,"TEKNIS_PER_RE":0.67,"TEKNIS_PER_PS":0.13},{"Service_Area":"RMG","HSA":"BADRI FAERUZIE","OSA":"AMCREW_RMG_6","MANJA_EXP":109,"MANJA":6,"MANJA_HPLUS":2,"NON_MANJA":0,"Total_PI":117,"CONTWORK":98,"CANCLWORK":5,"WORKFAIL":11,"STARTWORK":2,"COMPLETE":0,"Total_Inprogress":116,"PS_HI":89,"RE_HI":14,"PS_RE_PCT":76.07,"Outlook_PS":8,"Outlook_PS_RE_PCT":6.84,"MTD_PS":117,"MTD_RE":103,"MTD_PS_RE_PCT":113.59,"JML_TEKNISI":6,"TEKNIS_PER_RE":0.43,"TEKNIS_PER_PS":0.07},{"Service_Area":"TBE","HSA":"HERU FAHRUDIN","OSA":"AMCREW_TBE_1","MANJA_EXP":169,"MANJA":4,"MANJA_HPLUS":1,"NON_MANJA":1,"Total_PI":175,"CONTWORK":144,"CANCLWORK":15,"WORKFAIL":15,"STARTWORK":1,"COMPLETE":0,"Total_Inprogress":175,"PS_HI":136,"RE_HI":27,"PS_RE_PCT":77.71,"Outlook_PS":5,"Outlook_PS_RE_PCT":2.86,"MTD_PS":175,"MTD_RE":163,"MTD_PS_RE_PCT":107.36,"JML_TEKNISI":11,"TEKNIS_PER_RE":0.41,"TEKNIS_PER_PS":0.08}],"amcrew_summary":[],"totals":{"MANJA_EXP":3683,"MANJA":211,"MANJA_HPLUS":33,"NON_MANJA":3,"Total_PI":3930,"CONTWORK":3255,"CANCLWORK":363,"WORKFAIL":196,"STARTWORK":72,"COMPLETE":36,"Total_Inprogress":3922,"PS_HI":2989,"RE_HI":603,"PS_RE_PCT":76.06,"Outlook_PS":244,"Outlook_PS_RE_PCT":6.21,"MTD_PS":3930,"MTD_RE":3592,"MTD_PS_RE_PCT":109.41,"JML_TEKNISI":298,"TEKNIS_PER_RE":0.49,"TEKNIS_PER_PS":0.1},"generated_at":"2026-06-19","total_records":3930};
    }

    renderStats() {
        const stats = [
            { icon: '\ud83d\udccb', value: (this.totals.Total_PI || 0).toLocaleString(), label: 'Total Order PI', cls: '' },
            { icon: '\u23f3', value: (this.totals.Total_Inprogress || 0).toLocaleString(), label: 'Total Inprogress', cls: 'warning' },
            { icon: '\ud83d\udcca', value: (this.totals.PS_RE_PCT || 0) + '%', label: 'PS/RE %', cls: this.totals.PS_RE_PCT >= 80 ? 'success' : this.totals.PS_RE_PCT >= 60 ? 'warning' : 'danger' },
            { icon: '\ud83d\udc77', value: (this.totals.JML_TEKNISI || 0).toLocaleString(), label: 'Jumlah Teknisi', cls: '' },
            { icon: '\u26a0\ufe0f', value: (this.totals.MANJA_EXP || 0).toLocaleString(), label: 'Manja Expired', cls: 'danger' }
        ];

        const grid = document.getElementById('statsGrid');
        if (!grid) return;
        grid.innerHTML = stats.map(s => `
            <div class="stat-card ${s.cls}">
                <div class="stat-icon">${s.icon}</div>
                <div class="value">${s.value}</div>
                <div class="label">${s.label}</div>
            </div>
        `).join('');
    }

    renderTable() {
        const tbody = document.getElementById('tableBody');
        if (!tbody) return;

        let data = [...this.stoData];

        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            data = data.filter(r => 
                (r.Service_Area && r.Service_Area.toLowerCase().includes(q)) ||
                (r.HSA && r.HSA.toLowerCase().includes(q)) ||
                (r.OSA && r.OSA.toLowerCase().includes(q))
            );
        }

        if (this.sortColumn) {
            data.sort((a, b) => {
                const valA = a[this.sortColumn] || 0;
                const valB = b[this.sortColumn] || 0;
                return this.sortDirection === 'asc' ? valA - valB : valB - valA;
            });
        }

        tbody.innerHTML = data.map(row => this.createRowHTML(row)).join('');

        const countEl = document.getElementById('rowCount');
        if (countEl) countEl.textContent = `${data.length} area`;
    }

    createRowHTML(row) {
        const psReClass = row.PS_RE_PCT >= 80 ? 'val-good' : row.PS_RE_PCT >= 60 ? 'val-warning' : 'val-danger';
        const mtdClass = row.MTD_PS_RE_PCT >= 100 ? 'val-good' : row.MTD_PS_RE_PCT >= 80 ? 'val-warning' : 'val-danger';
        const manjaClass = row.MANJA_EXP > 200 ? 'cell-red' : row.MANJA_EXP > 100 ? 'cell-yellow' : '';
        const canclClass = row.CANCLWORK > 20 ? 'cell-red' : row.CANCLWORK > 10 ? 'cell-yellow' : '';

        return `<tr class="clickable" onclick="app.showDetail('${row.Service_Area}')">
            <td><strong>${row.Service_Area}</strong></td>
            <td>${row.HSA || '-'}</td>
            <td>${row.OSA || '-'}</td>
            <td class="${manjaClass}">${row.MANJA_EXP}</td>
            <td>${row.MANJA}</td>
            <td>${row.MANJA_HPLUS}</td>
            <td>${row.NON_MANJA}</td>
            <td><strong>${row.Total_PI}</strong></td>
            <td>${row.CONTWORK}</td>
            <td class="${canclClass}">${row.CANCLWORK}</td>
            <td>${row.WORKFAIL}</td>
            <td>${row.STARTWORK}</td>
            <td>${row.COMPLETE}</td>
            <td><strong>${row.Total_Inprogress}</strong></td>
            <td class="val-good">${row.PS_HI}</td>
            <td>${row.RE_HI}</td>
            <td class="${psReClass}">${row.PS_RE_PCT}%</td>
            <td>${row.Outlook_PS}</td>
            <td>${row.Outlook_PS_RE_PCT}%</td>
            <td class="${mtdClass}">${row.MTD_PS_RE_PCT}%</td>
            <td>${row.JML_TEKNISI}</td>
            <td>${row.TEKNIS_PER_RE}</td>
            <td>${row.TEKNIS_PER_PS}</td>
        </tr>`;
    }

    renderFooter() {
        const t = this.totals;
        const footer = document.getElementById('tableFooter');
        if (!footer) return;

        footer.innerHTML = `<tr>
            <td colspan="3" class="total-label">\ud83d\udcca TOTAL SOUTHERN JAKARTA</td>
            <td>${(t.MANJA_EXP || 0).toLocaleString()}</td>
            <td>${(t.MANJA || 0).toLocaleString()}</td>
            <td>${(t.MANJA_HPLUS || 0).toLocaleString()}</td>
            <td>${(t.NON_MANJA || 0).toLocaleString()}</td>
            <td>${(t.Total_PI || 0).toLocaleString()}</td>
            <td>${(t.CONTWORK || 0).toLocaleString()}</td>
            <td>${(t.CANCLWORK || 0).toLocaleString()}</td>
            <td>${(t.WORKFAIL || 0).toLocaleString()}</td>
            <td>${(t.STARTWORK || 0).toLocaleString()}</td>
            <td>${(t.COMPLETE || 0).toLocaleString()}</td>
            <td>${(t.Total_Inprogress || 0).toLocaleString()}</td>
            <td>${(t.PS_HI || 0).toLocaleString()}</td>
            <td>${(t.RE_HI || 0).toLocaleString()}</td>
            <td>${t.PS_RE_PCT || 0}%</td>
            <td>${(t.Outlook_PS || 0).toLocaleString()}</td>
            <td>${t.Outlook_PS_RE_PCT || 0}%</td>
            <td>${t.MTD_PS_RE_PCT || 0}%</td>
            <td>${(t.JML_TEKNISI || 0).toLocaleString()}</td>
            <td>${t.TEKNIS_PER_RE || 0}</td>
            <td>${t.TEKNIS_PER_PS || 0}</td>
        </tr>`;
    }

    initCharts() {
        this.renderPiChart();
        this.renderInprogressChart();
        this.renderPsReChart();
    }

    renderPiChart() {
        const ctx = document.getElementById('piChart');
        if (!ctx) return;
        if (this.charts.pi) this.charts.pi.destroy();

        this.charts.pi = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Manja Exp', 'Manja', 'Manja H+', 'Non Manja'],
                datasets: [{
                    data: [this.totals.MANJA_EXP, this.totals.MANJA, this.totals.MANJA_HPLUS, this.totals.NON_MANJA],
                    backgroundColor: ['#c62828', '#f57c00', '#fbc02d', '#2e7d32'],
                    borderWidth: 2, borderColor: '#fff'
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { padding: 20, font: { size: 12 } } },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => {
                                const total = ctx.dataset.data.reduce((a,b) => a+b, 0);
                                const pct = ((ctx.raw / total) * 100).toFixed(1);
                                return ` ${ctx.label}: ${ctx.raw.toLocaleString()} (${pct}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    renderInprogressChart() {
        const ctx = document.getElementById('inprogressChart');
        if (!ctx) return;
        if (this.charts.inprogress) this.charts.inprogress.destroy();

        this.charts.inprogress = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.stoData.map(d => d.Service_Area),
                datasets: [
                    { label: 'Contwork', data: this.stoData.map(d => d.CONTWORK), backgroundColor: '#1976d2' },
                    { label: 'Canclwork', data: this.stoData.map(d => d.CANCLWORK), backgroundColor: '#c62828' },
                    { label: 'Workfail', data: this.stoData.map(d => d.WORKFAIL), backgroundColor: '#f57c00' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { x: { stacked: true, ticks: { font: { size: 10 } } }, y: { stacked: true, beginAtZero: true } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    renderPsReChart() {
        const ctx = document.getElementById('psReChart');
        if (!ctx) return;
        if (this.charts.psre) this.charts.psre.destroy();

        this.charts.psre = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.stoData.map(d => d.Service_Area),
                datasets: [
                    { label: 'PS HI', data: this.stoData.map(d => d.PS_HI), backgroundColor: '#2e7d32' },
                    { label: 'RE HI', data: this.stoData.map(d => d.RE_HI), backgroundColor: '#f57c00' }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    showDetail(sto) {
        const modal = document.getElementById('detailModal');
        const title = document.getElementById('modalStoName');
        const tbody = document.getElementById('detailTableBody');

        if (title) title.textContent = sto;
        if (modal) modal.classList.add('active');

        const detailData = this.amcrewData.filter(a => a.STO === sto);

        if (!tbody) return;
        if (detailData.length === 0) {
            tbody.innerHTML = '<tr><td colspan="14" style="padding:40px;text-align:center;color:#999;">Tidak ada data detail untuk STO ini</td></tr>';
            return;
        }

        tbody.innerHTML = detailData.map(row => {
            const psReClass = row.PS_RE_PCT >= 80 ? 'val-good' : row.PS_RE_PCT >= 60 ? 'val-warning' : 'val-danger';
            return `<tr>
                <td><strong>${row.STO}</strong></td>
                <td>${row.AMCREW}</td>
                <td>${row.CHIEF_NAME || '-'}</td>
                <td>${row.MANJA_EXP}</td>
                <td>${row.MANJA}</td>
                <td>${row.MANJA_HPLUS}</td>
                <td><strong>${row.Total_PI}</strong></td>
                <td>${row.CONTWORK}</td>
                <td>${row.CANCLWORK}</td>
                <td>${row.WORKFAIL}</td>
                <td><strong>${row.Total_Inprogress}</strong></td>
                <td class="val-good">${row.PS_HI}</td>
                <td>${row.RE_HI}</td>
                <td class="${psReClass}">${row.PS_RE_PCT}%</td>
            </tr>`;
        }).join('');
    }

    closeModal() {
        const modal = document.getElementById('detailModal');
        if (modal) modal.classList.remove('active');
    }

    async handleFileUpload(file) {
        this.showLoading('Memproses file...');
        try {
            const data = await file.arrayBuffer();
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet);
            this.showToast(`\u2705 File berhasil diproses! ${jsonData.length} baris data.`, 'success');
        } catch (err) {
            this.showToast('\u274c Gagal memproses file: ' + err.message, 'error');
        } finally {
            this.hideLoading();
        }
    }

    exportToExcel() {
        const wb = XLSX.utils.book_new();
        const ws1 = XLSX.utils.json_to_sheet(this.stoData);
        XLSX.utils.book_append_sheet(wb, ws1, "Summary STO");
        const ws2 = XLSX.utils.json_to_sheet(this.amcrewData);
        XLSX.utils.book_append_sheet(wb, ws2, "Detail AMCREW");
        const ws3 = XLSX.utils.json_to_sheet([this.totals]);
        XLSX.utils.book_append_sheet(wb, ws3, "Totals");
        XLSX.writeFile(wb, `Dashboard_Fulfillment_${new Date().toISOString().split('T')[0]}.xlsx`);
        this.showToast('\ud83d\udce4 File Excel berhasil diunduh!', 'success');
    }

    setupEventListeners() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value;
                this.renderTable();
            });
        }

        const fileInput = document.getElementById('fileInput');
        const uploadArea = document.getElementById('uploadArea');

        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                if (e.target.files[0]) this.handleFileUpload(e.target.files[0]);
            });
        }

        if (uploadArea) {
            uploadArea.addEventListener('click', () => fileInput?.click());
            uploadArea.addEventListener('dragover', (e) => { e.preventDefault(); uploadArea.classList.add('dragover'); });
            uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragover'));
            uploadArea.addEventListener('drop', (e) => {
                e.preventDefault(); uploadArea.classList.remove('dragover');
                const file = e.dataTransfer.files[0];
                if (file) this.handleFileUpload(file);
            });
        }

        const modal = document.getElementById('detailModal');
        if (modal) {
            modal.addEventListener('click', (e) => { if (e.target === modal) this.closeModal(); });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeModal();
            if (e.ctrlKey && e.key === 'e') { e.preventDefault(); this.exportToExcel(); }
        });
    }

    showLoading(text) {
        const el = document.getElementById('loadingOverlay');
        const txt = document.getElementById('loadingText');
        if (el) el.classList.add('active');
        if (txt) txt.textContent = text;
    }

    hideLoading() {
        const el = document.getElementById('loadingOverlay');
        if (el) el.classList.remove('active');
    }

    showToast(message, type) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? '\u2705' : type === 'error' ? '\u274c' : '\u26a0\ufe0f';
        toast.innerHTML = `<span style="font-size:18px;">${icon}</span><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; setTimeout(() => toast.remove(), 300); }, 4000);
    }

    sortTable(column) {
        if (this.sortColumn === column) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            this.sortColumn = column;
            this.sortDirection = 'desc';
        }
        this.renderTable();
    }
}

let app;
document.addEventListener('DOMContentLoaded', () => { app = new DashboardApp(); });
