// === KONSTANTA & KONFIGURASI AWAL ===
const SUPER_ADMIN_USER = 'superadmin';
const SUPER_ADMIN_PASS = 'christo2026';
const OWNER_WA_NUMBER = '6281239502700';

const MAPEL_KOLOM_A = [
    'Pendidikan Agama & Budi Pekerti',
    'Pendidikan Pancasila dan Kewarganegaraan',
    'Bahasa Indonesia',
    'Matematika',
    'IPAS'
];

const MAPEL_KOLOM_B = [
    'Seni Budaya dan Prakarya (SBdP)',
    'Pendidikan Jasmani, Olahraga dan Kesehatan (PJOK)',
    'Muatan Lokal (Bahasa Daerah - Tenun Lokal)'
];

const ALL_MAPEL_HEADER = [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B];
const KELAS_LIST = ['I', 'II', 'III', 'IV', 'V', 'VI'];

// Structure Data Default untuk Sekolah Pertama (SD NEGERI 1 SOE)
const DEFAULT_SCHOOL_DATA = {
    status: 'active',
    waOperator: '-',
    auth: { pass: 'raporsd', changed: true },
    sekolah: {
        pemerintahYayasan: 'PEMERINTAH KABUPATEN TIMOR TENGAH SELATAN',
        namaSekolah: 'SD NEGERI 1 SOE',
        npsn: '50102030',
        alamat: 'Jl. Ahmad Yani No. 12',
        kodePosTelp: '85511 / (0388) 21001',
        desaKelurahan: 'Soe',
        kecamatan: 'Kota Soe',
        kabupaten: 'Timor Tengah Selatan',
        provinsi: 'Nusa Tenggara Timur',
        website: 'www.sdn1soe.sch.id',
        email: 'info@sdn1soe.sch.id',
        logoUrl: 'assets/img/logo-tutwuri.png',
        tahunAjaran: '2026/2027',
        semester: '2 (Genap)',
        kepsekNama: 'Drs. Yosafat T., M.Pd',
        kepsekNip: '19680512 199303 1 005',
        tempatTanggalCetak: 'Soe, 19 Juni 2027'
    },
    wali: [
        { kelas: 'I', nama: 'Maria B, S.Pd', nip: '19820101 200501 2 001', username: '50102030-I', pass: 'wali1' },
        { kelas: 'II', nama: 'Stefanus N, S.Pd', nip: '19850202 200801 1 002', username: '50102030-II', pass: 'wali2' },
        { kelas: 'III', nama: 'Anatolia K, S.Pd', nip: '19890303 201101 2 003', username: '50102030-III', pass: 'wali3' },
        { kelas: 'IV', nama: 'Petrus S, S.Pd', nip: '19900404 201401 1 004', username: '50102030-IV', pass: 'wali4' },
        { kelas: 'V', nama: 'Yustina L, S.Pd', nip: '19920505 201701 2 005', username: '50102030-V', pass: 'wali5' },
        { kelas: 'VI', nama: 'Wendelinus Christo Snae, SE', nip: '19900606 202001 1 006', username: '50102030-VI', pass: 'wali6' }
    ],
    siswa: [
        {
            uid: 'SIS-50102030-VI-1', noUrut: 1, kelas: 'VI', nis: '2021001', nisn: '0123456789', nama: 'Aditya Pratama',
            ttl: 'Soe, 12 Januari 2014', jk: 'Laki-Laki', agama: 'Katolik', statusKeluarga: 'Anak Kandung',
            anakKe: 1, alamat: 'Jl. Cendana No. 4', telp: '081234567890', sekolahAsal: 'TK Pembina',
            diterimaKelas: 'I', diterimaTanggal: '15 Juli 2020', ayah: 'Markus Pratama', ibu: 'Esteria S',
            alamatOrangTua: 'Jl. Cendana No. 4', pekerjaanAyah: 'PNS', pekerjaanIbu: 'Ibu Rumah Tangga',
            namaWali: '-', alamatWali: '-', telpWali: '-', pekerjaanWali: '-'
        },
        {
            uid: 'SIS-50102030-VI-2', noUrut: 2, kelas: 'VI', nis: '2021002', nisn: '0123456790', nama: 'Beatrix Neno',
            ttl: 'Soe, 25 Maret 2014', jk: 'Perempuan', agama: 'Kristen Protestan', statusKeluarga: 'Anak Kandung',
            anakKe: 2, alamat: 'Jl. Mawar No. 10', telp: '081234567891', sekolahAsal: 'TK Kasih',
            diterimaKelas: 'I', diterimaTanggal: '15 Juli 2020', ayah: 'Yohanes Neno', ibu: 'Marta R',
            alamatOrangTua: 'Jl. Mawar No. 10', pekerjaanAyah: 'Wiraswasta', pekerjaanIbu: 'Guru',
            namaWali: '-', alamatWali: '-', telpWali: '-', pekerjaanWali: '-'
        }
    ],
    nilai: [
        {
            nisn: '0123456789',
            siswaUid: 'SIS-50102030-VI-1',
            mapel: {
                'Pendidikan Agama & Budi Pekerti': { kkm: 70, uh1: 95, uh2: 95, uh3: 95, uts: 95, uas: 95, nilai: 95 },
                'Pendidikan Pancasila dan Kewarganegaraan': { kkm: 70, uh1: 88, uh2: 88, uh3: 88, uts: 88, uas: 88, nilai: 88 },
                'Bahasa Indonesia': { kkm: 70, uh1: 85, uh2: 85, uh3: 85, uts: 85, uas: 85, nilai: 85 },
                'Matematika': { kkm: 70, uh1: 100, uh2: 100, uh3: 100, uts: 100, uas: 100, nilai: 100 },
                'IPAS': { kkm: 70, uh1: 75, uh2: 75, uh3: 75, uts: 75, uas: 75, nilai: 75 },
                'Seni Budaya dan Prakarya (SBdP)': { kkm: 70, uh1: 65, uh2: 65, uh3: 65, uts: 65, uas: 65, nilai: 65 },
                'Pendidikan Jasmani, Olahraga dan Kesehatan (PJOK)': { kkm: 70, uh1: 80, uh2: 80, uh3: 80, uts: 80, uas: 80, nilai: 80 },
                'Muatan Lokal (Bahasa Daerah - Tenun Lokal)': { kkm: 70, uh1: 90, uh2: 90, uh3: 90, uts: 90, uas: 90, nilai: 90 }
            },
            ekstra: [
                { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
                { nama: 'UKS / Dokter Cilik', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan yang baik' },
                { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
            ],
            absensi: { sakit: '0', izin: '1', alpa: '0' },
            catatan: 'Pertahankan prestasi belajar yang sangat memuaskan ini. Tingkatkan terus kedisiplinan dan rasa percaya diri.',
            keputusan: 'Naik Kelas'
        }
    ],
    administrasi: [],
    absensiBulanan: {},
    spmbConfig: {
        isOpen: true,
        kuota: 28,
        tanggalPatokan: '2027-07-01',
        waPanitia: '6281239502700',
        infoSyarat: 'Pendaftaran Murid Baru Kelas I dibuka secara online. Siapkan Akta Kelahiran, Kartu Keluarga (KK), dan Ijazah/Surat Keterangan TK.'
    },
    pendaftar: []
};

// Database Multi-Sekolah + Status Maintenance Global
const DEFAULT_MULTI_DB = {
    maintenance: {
        active: false,
        message: 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.'
    },
    schools: {
        "50102030": DEFAULT_SCHOOL_DATA
    }
};

// Helper mengecek apakah NIS/NISN merupakan tanda kosong / belum ada ('-')
function isBlankId(val) {
    const s = String(val ?? '').trim();
    return s === '' || s === '-' || s === '--' || s.toLowerCase() === 'null' || s.toLowerCase() === 'undefined';
}

// Helper format tampilan NIS / NISN agar selalu bersih ('-' jika kosong)
function formatDisplayId(val) {
    return isBlankId(val) ? '-' : String(val).trim();
}

// Helper kunci relasi internal unik per siswa (memakai NISN asli jika ada, atau UID jika NISN bertanda '-')
function getSiswaRelationKey(siswa) {
    if (!siswa) return '';
    if (!isBlankId(siswa.nisn)) return String(siswa.nisn).trim();
    return String(siswa.uid || '').trim();
}

// Helper mencocokkan objek nilai milik siswa tertentu secara akurat (aman untuk NISN = '-')
function isNilaiMatchSiswa(nilaiObj, siswa) {
    if (!nilaiObj || !siswa) return false;
    if (nilaiObj.siswaUid && siswa.uid) {
        return String(nilaiObj.siswaUid).trim() === String(siswa.uid).trim();
    }
    if (!isBlankId(siswa.nisn) && !isBlankId(nilaiObj.nisn)) {
        return String(nilaiObj.nisn).trim() === String(siswa.nisn).trim();
    }
    return String(nilaiObj.nisn || '').trim() === String(siswa.uid || '').trim();
}

// Pembersih karakter terlarang pada key objek untuk Firebase (., #, $, /, [, ])
function sanitizeFirebaseKeys(obj) {
    if (obj === undefined) return null;
    if (Array.isArray(obj)) {
        return obj.map(item => item === undefined ? null : sanitizeFirebaseKeys(item));
    } else if (obj !== null && typeof obj === 'object') {
        const cleanObj = {};
        Object.keys(obj).forEach(key => {
            if (obj[key] === undefined) return;
            const safeKey = key.replace(/[.#$\/\[\]]/g, ' - ').replace(/\s+/g, ' ').trim();
            cleanObj[safeKey] = sanitizeFirebaseKeys(obj[key]);
        });
        return cleanObj;
    }
    return obj;
}

// Helper mengonversi objek indeks Firebase {0:..., 1:...} kembali menjadi Array murni tanpa menghapus data
function toCleanArray(val) {
    if (Array.isArray(val)) return val.filter(item => item !== null && item !== undefined);
    if (val && typeof val === 'object') {
        return Object.keys(val)
            .sort((a, b) => Number(a) - Number(b))
            .map(k => val[k])
            .filter(item => item !== null && item !== undefined);
    }
    return [];
}

// Fungsi normalisasi struktur data & pemberian UID unik per siswa
function normalizeSchoolData(schoolObj, npsnKey) {
    if (!schoolObj) return null;
    if (!schoolObj.status) schoolObj.status = 'active';
    if (!schoolObj.waOperator) schoolObj.waOperator = '-';
    if (!schoolObj.auth) schoolObj.auth = { pass: 'raporsd', changed: true };
    if (!schoolObj.sekolah) schoolObj.sekolah = { namaSekolah: 'Sekolah', npsn: npsnKey };

    if (!schoolObj.spmbConfig) {
        schoolObj.spmbConfig = {
            isOpen: true,
            kuota: 28,
            tanggalPatokan: '2027-07-01',
            waPanitia: schoolObj.waOperator !== '-' ? schoolObj.waOperator : OWNER_WA_NUMBER,
            infoSyarat: 'Pendaftaran Murid Baru Kelas I dibuka secara online. Siapkan Akta Kelahiran, Kartu Keluarga (KK), dan Ijazah/Surat Keterangan TK.'
        };
    }
    schoolObj.pendaftar = toCleanArray(schoolObj.pendaftar);

    schoolObj.siswa = toCleanArray(schoolObj.siswa);
    const usedUids = new Set();

    schoolObj.siswa.forEach((s, idx) => {
        if (s) {
            s.kelas = String(s.kelas || 'I').trim().toUpperCase();
            s.nisn = isBlankId(s.nisn) ? '-' : String(s.nisn).trim();
            s.nis = isBlankId(s.nis) ? '-' : String(s.nis).trim();

            if (!s.uid || usedUids.has(s.uid)) {
                const baseId = !isBlankId(s.nisn) ? s.nisn : `NONISN-${idx + 1}`;
                s.uid = `SIS-${npsnKey}-${s.kelas}-${baseId}-${idx}`;
            }
            usedUids.add(s.uid);
        }
    });

    schoolObj.administrasi = toCleanArray(schoolObj.administrasi);
    if (!schoolObj.absensiBulanan || typeof schoolObj.absensiBulanan !== 'object') {
        schoolObj.absensiBulanan = {};
    }

    const rawNilai = toCleanArray(schoolObj.nilai);
    const nilaiMap = new Map();
    const hitungTerisi = (item) => {
        if (!item || !item.mapel) return 0;
        return Object.values(item.mapel).filter(m => m && m.nilai !== '' && m.nilai !== null && !isNaN(m.nilai)).length;
    };

    rawNilai.forEach(n => {
        if (!n) return;
        const rawKey = String(n.siswaUid || n.nisn || '').trim();
        if (!rawKey || rawKey === '-') return;

        if (!n.siswaUid) {
            const matchedSiswa = schoolObj.siswa.find(s =>
                (!isBlankId(s.nisn) && String(s.nisn).trim() === rawKey) ||
                String(s.uid).trim() === rawKey
            );
            if (matchedSiswa) n.siswaUid = matchedSiswa.uid;
        }

        const dedupKey = String(n.siswaUid || rawKey).trim();

        if (n.mapel && n.mapel['Muatan Lokal (Bahasa Daerah/Tenun Lokal)']) {
            n.mapel['Muatan Lokal (Bahasa Daerah - Tenun Lokal)'] = n.mapel['Muatan Lokal (Bahasa Daerah/Tenun Lokal)'];
            delete n.mapel['Muatan Lokal (Bahasa Daerah/Tenun Lokal)'];
        }

        if (!nilaiMap.has(dedupKey)) {
            nilaiMap.set(dedupKey, n);
        } else {
            const existing = nilaiMap.get(dedupKey);
            if (hitungTerisi(n) >= hitungTerisi(existing)) {
                nilaiMap.set(dedupKey, n);
            }
        }
    });
    schoolObj.nilai = Array.from(nilaiMap.values());

    schoolObj.wali = toCleanArray(schoolObj.wali);
    if (schoolObj.wali.length === 0) {
        schoolObj.wali = KELAS_LIST.map((k, i) => ({
            kelas: k,
            nama: `Wali Kelas ${k}`,
            nip: '-',
            username: `${npsnKey}-${k}`,
            pass: `wali${i + 1}`
        }));
    } else {
        schoolObj.wali.forEach((w, i) => {
            if (!w.username) w.username = `${npsnKey}-${w.kelas}`;
            if (!w.pass) w.pass = `wali${i + 1}`;
        });
    }
    return schoolObj;
}

let multiDb = JSON.parse(localStorage.getItem('RAPOR_SD_MULTI_DB')) || DEFAULT_MULTI_DB;
if (!multiDb || !multiDb.schools) {
    multiDb = DEFAULT_MULTI_DB;
}
if (!multiDb.maintenance) {
    multiDb.maintenance = {
        active: false,
        message: 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.'
    };
}
Object.keys(multiDb.schools).forEach(k => normalizeSchoolData(multiDb.schools[k], k));

let currentNpsn = sessionStorage.getItem('RAPOR_CURRENT_NPSN') || null;
let currentUserRole = sessionStorage.getItem('RAPOR_USER_ROLE') || 'admin';
let currentWaliKelas = sessionStorage.getItem('RAPOR_WALI_KELAS') || null;

// State Mode Publik SPMB
let isPublicSpmbMode = false;
let publicSpmbNpsn = null;
let publicSpmbTab = 'info';

// Pointer 'db' mengarah pada sekolah yang sedang login
let db = (currentNpsn && multiDb.schools[currentNpsn]) ? multiDb.schools[currentNpsn] : null;

// === BANNER & PROTEKSI MODE MAINTENANCE ===
function updateMaintenanceLoginBanner() {
    const isMaint = multiDb?.maintenance?.active === true;
    const msg = multiDb?.maintenance?.message || 'Sistem sedang dalam pemeliharaan & pembaruan. Silakan coba beberapa saat lagi.';
    const loginForm = document.getElementById('form-login');
    if (!loginForm) return;

    let banner = document.getElementById('maintenance-login-banner');
    if (isMaint) {
        if (!banner) {
            banner = document.createElement('div');
            banner.id = 'maintenance-login-banner';
            banner.className = 'mb-4 p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs leading-relaxed shadow-lg';
            loginForm.parentNode.insertBefore(banner, loginForm);
        }
        banner.innerHTML = `
            <div class="flex items-start gap-2.5">
                <span class="text-base">⚠️</span>
                <div>
                    <div class="font-extrabold text-amber-300 uppercase tracking-wide mb-0.5">Pemberitahuan Pemeliharaan Sistem</div>
                    <div>${msg}</div>
                    <div class="text-[10px] text-amber-400/80 mt-1">*Login Admin Sekolah &amp; Wali Kelas ditutup sementara selama proses pembaruan.</div>
                </div>
            </div>
        `;
    } else if (banner) {
        banner.remove();
    }
}

function enforceMaintenanceKickout() {
    const isMaint = multiDb?.maintenance?.active === true;
    const loggedIn = sessionStorage.getItem('RAPOR_LOGGED_IN') === 'true';
    const role = sessionStorage.getItem('RAPOR_USER_ROLE');
    const isSuperAdminTest = sessionStorage.getItem('RAPOR_SUPERADMIN_IMPERSONATE') === 'true';

    if (isMaint && loggedIn && role !== 'superadmin' && !isSuperAdminTest) {
        const msg = multiDb?.maintenance?.message || 'Aplikasi sedang dalam pemeliharaan/pembaruan oleh pengelola.';
        sessionStorage.clear();
        alert(`⚠️ PEMBERITAHUAN MAINTENANCE\n\n${msg}\n\nSesi Anda ditutup sementara hingga pembaruan selesai.`);
        location.reload();
    }
}

// === FIREBASE REALTIME SINKRONISASI ===
let isFirebaseLoaded = false;
if (typeof realDB !== 'undefined') {
    realDB.ref('multiDb').on('value', (snapshot) => {
        const val = snapshot.val();
        if (val && val.schools) {
            Object.keys(val.schools).forEach(k => normalizeSchoolData(val.schools[k], k));
            Object.keys(multiDb.schools).forEach(localNpsn => {
                if (!val.schools[localNpsn]) {
                    val.schools[localNpsn] = multiDb.schools[localNpsn];
                }
            });
            if (!val.maintenance) {
                val.maintenance = {
                    active: false,
                    message: 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.'
                };
            }
            multiDb = val;
            localStorage.setItem('RAPOR_SD_MULTI_DB', JSON.stringify(multiDb));
            if (currentNpsn && multiDb.schools[currentNpsn]) {
                db = multiDb.schools[currentNpsn];
            }

            if (isPublicSpmbMode) {
                renderPublicSpmbPortal();
                isFirebaseLoaded = true;
                return;
            }

            updateMaintenanceLoginBanner();
            enforceMaintenanceKickout();

            const isModalOpen = !document.getElementById('siswa-modal')?.classList.contains('hidden');

            if (!isFirebaseLoaded && sessionStorage.getItem('RAPOR_LOGGED_IN') === 'true') {
                isFirebaseLoaded = true;
                checkAuth();
                if (currentUserRole === 'superadmin') {
                    renderSuperAdminPanel();
                } else if (db && !isModalOpen) {
                    renderView();
                }
            } else if (isFirebaseLoaded && db && !isModalOpen && currentUserRole !== 'superadmin') {
                if (currentTab === 'administrasi' && adminSubTab === 'siswa') {
                    initSiswaTable();
                } else if (currentTab === 'spmb') {
                    initAdminSpmbData();
                }
            }
            isFirebaseLoaded = true;
        } else {
            saveDB();
            isFirebaseLoaded = true;
        }
    }, (err) => {
        console.warn("Firebase offline atau belum aktif, menggunakan penyimpanan lokal:", err.message);
    });
}

// === PENYIMPANAN TERISOLASI PER WALI KELAS (ANTI TABRAKAN / OVERWRITE) ===
function saveDB(scope = 'auto') {
    if (currentNpsn && db && currentUserRole !== 'superadmin') {
        normalizeSchoolData(db, currentNpsn);
        multiDb.schools[currentNpsn] = db;
    }
    multiDb = sanitizeFirebaseKeys(multiDb);
    localStorage.setItem('RAPOR_SD_MULTI_DB', JSON.stringify(multiDb));

    if (typeof realDB !== 'undefined') {
        if (currentUserRole === 'wali' && currentWaliKelas && currentNpsn && scope !== 'full') {
            const kelasSaya = currentWaliKelas;
            const siswaKelasSaya = (db.siswa || []).filter(s => s.kelas === kelasSaya);
            const nilaiKelasSaya = (db.nilai || []).filter(n => siswaKelasSaya.some(s => isNilaiMatchSiswa(n, s)));
            const waliObjSaya = (db.wali || []).find(w => w.kelas === kelasSaya);
            const admKelasSaya = (db.administrasi || []).filter(a => a.kelas === kelasSaya);

            const schoolRef = realDB.ref(`multiDb/schools/${currentNpsn}`);
            schoolRef.transaction((serverSchool) => {
                if (!serverSchool) return sanitizeFirebaseKeys(db);

                const srvSiswa = toCleanArray(serverSchool.siswa);
                const otherSiswa = srvSiswa.filter(s => s && String(s.kelas).trim().toUpperCase() !== kelasSaya);
                serverSchool.siswa = [...otherSiswa, ...siswaKelasSaya];

                const srvNilai = toCleanArray(serverSchool.nilai);
                const otherNilai = srvNilai.filter(n => n && otherSiswa.some(os => isNilaiMatchSiswa(n, os)));
                serverSchool.nilai = [...otherNilai, ...nilaiKelasSaya];

                const srvWali = toCleanArray(serverSchool.wali);
                if (waliObjSaya && srvWali.length > 0) {
                    const wIdx = srvWali.findIndex(w => w && w.kelas === kelasSaya);
                    if (wIdx !== -1) srvWali[wIdx] = waliObjSaya;
                    serverSchool.wali = srvWali;
                }

                const srvAdm = toCleanArray(serverSchool.administrasi);
                const otherAdm = srvAdm.filter(a => a && a.kelas !== kelasSaya);
                serverSchool.administrasi = [...admKelasSaya, ...otherAdm];

                if (!serverSchool.absensiBulanan) serverSchool.absensiBulanan = {};
                if (db.absensiBulanan) {
                    Object.keys(db.absensiBulanan).forEach(bulan => {
                        if (!serverSchool.absensiBulanan[bulan]) serverSchool.absensiBulanan[bulan] = {};
                        siswaKelasSaya.forEach(s => {
                            const rKey = getSiswaRelationKey(s);
                            if (db.absensiBulanan[bulan]?.[rKey]) {
                                serverSchool.absensiBulanan[bulan][rKey] = db.absensiBulanan[bulan][rKey];
                            }
                        });
                    });
                }

                return sanitizeFirebaseKeys(serverSchool);
            }).catch(err => {
                console.error("Gagal sinkronisasi terisolasi Wali Kelas ke Firebase:", err);
            });
            return;
        }

        realDB.ref('multiDb').set(multiDb).catch(err => {
            console.error("Gagal menyimpan ke Firebase:", err);
        });
    }
}

let currentTab = 'dashboard';
let currentSiswaUid = null;
let selectedKelasFilter = 'SEMUA';
let adminSubTab = 'siswa';
let selectedAdmKelas = 'SEMUA';
let selectedAbsenBulan = 'Juli';

// Helper untuk mendapatkan daftar siswa sesuai peran & filter aktif (Terkunci ketat per Wali Kelas)
function getActiveFilteredSiswa() {
    if (!db || !Array.isArray(db.siswa)) return [];
    if (currentUserRole === 'wali' && currentWaliKelas) {
        return db.siswa.filter(s => s.kelas === currentWaliKelas);
    }
    const activeFilter = currentTab === 'administrasi' ? selectedAdmKelas : selectedKelasFilter;
    if (activeFilter !== 'SEMUA') {
        return db.siswa.filter(s => s.kelas === activeFilter);
    }
    return db.siswa;
}

// Helper untuk mendapatkan objek siswa yang sedang aktif dipilih berdasarkan UID unik (anti geser indeks)
function getSelectedSiswa() {
    if (!db || !Array.isArray(db.siswa) || db.siswa.length === 0) return null;
    const filteredList = getActiveFilteredSiswa();
    if (filteredList.length === 0) {
        currentSiswaUid = null;
        return null;
    }

    if (currentSiswaUid) {
        const found = filteredList.find(s => s.uid === currentSiswaUid);
        if (found) return found;
    }

    const firstSiswa = filteredList[0];
    currentSiswaUid = firstSiswa.uid;
    return firstSiswa;
}

// Helper mengambil nama Orang Tua / Wali siswa untuk Tanda Tangan Rapor
function getNamaOrtuWaliRapor(siswa) {
    if (!siswa) return '';
    const cleanVal = (v) => {
        const str = String(v || '').trim();
        if (!str || str === '-' || str === '--' || str === '.' || str.toLowerCase() === 'tidak ada') return '';
        return str;
    };
    const wali = cleanVal(siswa.namaWali);
    const ayah = cleanVal(siswa.ayah);
    const ibu = cleanVal(siswa.ibu);

    if (wali) return wali;
    if (ayah) return ayah;
    if (ibu) return ibu;
    return '';
}

// === INISIALISASI APLIKASI (DETEKSI MODE PUBLIK SPMB OTOMATIS) ===
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') lucide.createIcons();

    const params = new URLSearchParams(window.location.search);
    const spmbParam = params.get('spmb') || params.get('ppdb');

    if (spmbParam !== null) {
        openPublicSpmbPortal(spmbParam.trim());
        return;
    }

    updateMaintenanceLoginBanner();
    enforceMaintenanceKickout();
    checkAuth();
    if (currentUserRole === 'superadmin' && sessionStorage.getItem('RAPOR_LOGGED_IN') === 'true') {
        renderSuperAdminPanel();
    } else if (db) {
        renderView();
    }
});

// Delegasi klik otomatis untuk tombol "Unduh Form Biodata" & "Unduh Form Nilai"
document.addEventListener('click', (e) => {
    const btn = e.target.closest('button, a');
    if (!btn) return;
    if (btn.hasAttribute('onclick')) return;

    const txt = (btn.innerText || btn.textContent || '').trim().toLowerCase();
    const idAttr = (btn.id || '').toLowerCase();

    if (
        (txt.includes('unduh') || txt.includes('download') || txt.includes('template')) &&
        (txt.includes('biodata') || idAttr.includes('biodata'))
    ) {
        e.preventDefault();
        downloadFormBiodataExcel();
    } else if (
        (txt.includes('unduh') || txt.includes('download') || txt.includes('template')) &&
        (txt.includes('nilai') || idAttr.includes('nilai'))
    ) {
        e.preventDefault();
        downloadFormNilaiExcel();
    }
});

function checkAuth() {
    if (isPublicSpmbMode) return;

    const loggedIn = sessionStorage.getItem('RAPOR_LOGGED_IN');
    const savedRole = sessionStorage.getItem('RAPOR_USER_ROLE');
    const isSuperAdminTest = sessionStorage.getItem('RAPOR_SUPERADMIN_IMPERSONATE') === 'true';

    if (loggedIn === 'true' && savedRole === 'superadmin') {
        currentUserRole = 'superadmin';
        document.getElementById('login-modal')?.classList.add('hidden');
        document.getElementById('spmb-public-view')?.classList.add('hidden');
        document.getElementById('main-app')?.classList.remove('hidden');
        return;
    }

    if (multiDb?.maintenance?.active === true && loggedIn === 'true' && !isSuperAdminTest) {
        enforceMaintenanceKickout();
        return;
    }

    if (loggedIn === 'true' && currentNpsn && multiDb.schools && multiDb.schools[currentNpsn]) {
        db = normalizeSchoolData(multiDb.schools[currentNpsn], currentNpsn);
        
        currentUserRole = savedRole || 'admin';
        currentWaliKelas = sessionStorage.getItem('RAPOR_WALI_KELAS') || null;

        if (currentUserRole === 'wali' && currentWaliKelas) {
            selectedKelasFilter = currentWaliKelas;
            selectedAdmKelas = currentWaliKelas;
        }

        // Sembunyikan menu SPMB Panitia bagi Wali Kelas (khusus Admin Sekolah)
        const topSpmb = document.getElementById('top-tab-spmb');
        const sideSpmb = document.getElementById('side-tab-spmb');
        if (topSpmb) topSpmb.classList.toggle('hidden', currentUserRole === 'wali');
        if (sideSpmb) sideSpmb.parentElement?.classList.toggle('hidden', currentUserRole === 'wali');

        getSelectedSiswa();

        document.getElementById('login-modal')?.classList.add('hidden');
        document.getElementById('spmb-public-view')?.classList.add('hidden');
        document.getElementById('main-app')?.classList.remove('hidden');
        
        const userDisplay = document.getElementById('user-display');
        if (userDisplay) {
            const btnBackSuperAdmin = isSuperAdminTest
                ? `<button type="button" onclick="returnToSuperAdmin()" class="ml-2 px-2 py-0.5 text-[10px] bg-amber-500 hover:bg-amber-400 text-slate-950 rounded font-extrabold shadow transition-all">⬅ Kembali ke Super Admin</button>`
                : '';

            if (currentUserRole === 'admin') {
                userDisplay.innerHTML = `${db.sekolah.namaSekolah} <span class="px-1.5 py-0.5 text-[9px] bg-blue-500/20 text-blue-300 rounded font-bold">Admin Sekolah</span>${btnBackSuperAdmin}`;
            } else {
                const wObj = db.wali ? db.wali.find(w => w.kelas === currentWaliKelas) : null;
                userDisplay.innerHTML = `${wObj ? wObj.nama : 'Wali Kelas'} <span class="px-1.5 py-0.5 text-[9px] bg-emerald-500/20 text-emerald-300 rounded font-bold">🔒 Terkunci: Wali Kelas ${currentWaliKelas}</span>${btnBackSuperAdmin}`;
            }
        }
    } else {
        document.getElementById('login-modal')?.classList.remove('hidden');
        document.getElementById('spmb-public-view')?.classList.add('hidden');
        document.getElementById('main-app')?.classList.add('hidden');
        updateMaintenanceLoginBanner();
    }
}

// === INTERAKSI MODAL REGISTRASI & LOGIN ===
function toggleRegisterModal(show) {
    if (show && multiDb?.maintenance?.active === true) {
        alert(`⚠️ PEMBERITAHUAN MAINTENANCE\n\n${multiDb.maintenance.message}\n\nPendaftaran sekolah baru ditutup sementara selama pemeliharaan.`);
        return;
    }

    const regModal = document.getElementById('register-modal');
    const loginModal = document.getElementById('login-modal');
    
    if (show) {
        if (regModal) regModal.classList.remove('hidden');
        if (loginModal) loginModal.classList.add('hidden');
    } else {
        if (regModal) regModal.classList.add('hidden');
        if (loginModal) loginModal.classList.remove('hidden');
        updateMaintenanceLoginBanner();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function handleRegister(e) {
    e.preventDefault();
    if (multiDb?.maintenance?.active === true) {
        alert(`⚠️ PEMBERITAHUAN MAINTENANCE\n\n${multiDb.maintenance.message}`);
        return;
    }

    const npsn = document.getElementById('reg-npsn').value.trim();
    const namaSekolah = document.getElementById('reg-nama').value.trim();
    const waOperator = document.getElementById('reg-wa')?.value.trim() || '-';
    const password = document.getElementById('reg-pass').value.trim();

    if (!multiDb.schools) multiDb.schools = {};

    if (multiDb.schools[npsn]) {
        alert('NPSN Sekolah sudah terdaftar!');
        return;
    }

    multiDb.schools[npsn] = {
        status: 'pending',
        waOperator: waOperator,
        tglDaftar: new Date().toLocaleDateString('id-ID'),
        auth: { pass: password, changed: true },
        sekolah: {
            pemerintahYayasan: 'PEMERINTAH KABUPATEN / YAYASAN',
            namaSekolah: namaSekolah,
            npsn: npsn,
            alamat: 'Jl. Utama No. 1',
            kodePosTelp: '- / -',
            desaKelurahan: '-',
            kecamatan: '-',
            kabupaten: '-',
            provinsi: '-',
            website: '-',
            email: '-',
            logoUrl: 'assets/img/logo-tutwuri.png',
            tahunAjaran: '2026/2027',
            semester: '1 (Ganjil)',
            kepsekNama: '-',
            kepsekNip: '-',
            tempatTanggalCetak: '-'
        },
        wali: [
            { kelas: 'I', nama: 'Wali Kelas I', nip: '-', username: `${npsn}-I`, pass: 'wali1' },
            { kelas: 'II', nama: 'Wali Kelas II', nip: '-', username: `${npsn}-II`, pass: 'wali2' },
            { kelas: 'III', nama: 'Wali Kelas III', nip: '-', username: `${npsn}-III`, pass: 'wali3' },
            { kelas: 'IV', nama: 'Wali Kelas IV', nip: '-', username: `${npsn}-IV`, pass: 'wali4' },
            { kelas: 'V', nama: 'Wali Kelas V', nip: '-', username: `${npsn}-V`, pass: 'wali5' },
            { kelas: 'VI', nama: 'Wali Kelas VI', nip: '-', username: `${npsn}-VI`, pass: 'wali6' }
        ],
        siswa: [],
        nilai: [],
        administrasi: [],
        absensiBulanan: {},
        spmbConfig: {
            isOpen: true,
            kuota: 28,
            tanggalPatokan: '2027-07-01',
            waPanitia: waOperator,
            infoSyarat: 'Pendaftaran Murid Baru Kelas I dibuka secara online. Siapkan Akta Kelahiran, Kartu Keluarga (KK), dan Ijazah/Surat Keterangan TK.'
        },
        pendaftar: []
    };

    saveDB('full');
    alert(
        `Pengajuan pendaftaran ${namaSekolah} (NPSN: ${npsn}) berhasil dikirim!\n\n` +
        `Status akun saat ini: MENUNGGU KONFIRMASI.\n` +
        `Anda akan diarahkan ke WhatsApp Pemilik Aplikasi untuk aktivasi akun.`
    );

    const pesanWa = encodeURIComponent(
        `Halo Pemilik Aplikasi Rapor SD, saya telah mendaftarkan sekolah baru:\n` +
        `• Nama Sekolah: ${namaSekolah}\n` +
        `• NPSN: ${npsn}\n` +
        `• No. WA Operator: ${waOperator}\n` +
        `Mohon konfirmasi aktivasi akun sekolah kami. Terima kasih.`
    );
    window.open(`https://wa.me/${OWNER_WA_NUMBER}?text=${pesanWa}`, '_blank');
    
    document.getElementById('form-register')?.reset();
    toggleRegisterModal(false);
    const loginUserEl = document.getElementById('login-user');
    if (loginUserEl) loginUserEl.value = npsn;
}

// === PROSES LOGIN (SUPER ADMIN, ADMIN SEKOLAH & WALI KELAS) ===
const formLoginEl = document.getElementById('form-login');
if (formLoginEl) {
    formLoginEl.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
            const userInput = (document.getElementById('login-user')?.value || '').trim();
            const passInput = (document.getElementById('login-pass')?.value || '').trim();

            if (!userInput || !passInput) {
                alert('Harap isi Username dan Password terlebih dahulu!');
                return;
            }

            if (userInput === SUPER_ADMIN_USER && passInput === SUPER_ADMIN_PASS) {
                currentNpsn = null;
                currentUserRole = 'superadmin';
                currentWaliKelas = null;
                sessionStorage.setItem('RAPOR_USER_ROLE', 'superadmin');
                sessionStorage.setItem('RAPOR_LOGGED_IN', 'true');
                sessionStorage.removeItem('RAPOR_CURRENT_NPSN');
                sessionStorage.removeItem('RAPOR_WALI_KELAS');
                sessionStorage.removeItem('RAPOR_SUPERADMIN_IMPERSONATE');
                renderSuperAdminPanel();
                return;
            }

            if (multiDb?.maintenance?.active === true) {
                updateMaintenanceLoginBanner();
                alert(
                    `⚠️ MAAF, SEDANG DALAM PEMELIHARAAN SISTEM (MAINTENANCE)\n\n` +
                    `${multiDb.maintenance.message}\n\n` +
                    `Silakan coba login kembali setelah proses pembaruan selesai.`
                );
                return;
            }

            if (!multiDb || !multiDb.schools) {
                multiDb = DEFAULT_MULTI_DB;
            }

            if (multiDb.schools[userInput]) {
                const schoolAcc = normalizeSchoolData(multiDb.schools[userInput], userInput);

                if (schoolAcc.status === 'pending') {
                    alert(
                        `Akun sekolah ${schoolAcc.sekolah.namaSekolah} masih MENUNGGU KONFIRMASI dari Pemilik Aplikasi.\n\n` +
                        `Silakan hubungi WhatsApp Pemilik Aplikasi untuk mengaktifkan akun sekolah Anda.`
                    );
                    return;
                }

                if (schoolAcc.auth && String(passInput) === String(schoolAcc.auth.pass)) {
                    currentNpsn = userInput;
                    currentUserRole = 'admin';
                    currentWaliKelas = null;
                    selectedKelasFilter = 'SEMUA';
                    selectedAdmKelas = 'SEMUA';
                    currentSiswaUid = null;

                    sessionStorage.setItem('RAPOR_CURRENT_NPSN', currentNpsn);
                    sessionStorage.setItem('RAPOR_USER_ROLE', 'admin');
                    sessionStorage.removeItem('RAPOR_WALI_KELAS');
                    sessionStorage.removeItem('RAPOR_SUPERADMIN_IMPERSONATE');
                    sessionStorage.setItem('RAPOR_LOGGED_IN', 'true');
                    
                    db = schoolAcc;
                    getSelectedSiswa();
                    checkAuth();
                    renderView();
                    return;
                } else {
                    alert('Password Admin Sekolah salah!');
                    return;
                }
            }

            let waliFound = false;
            let passwordMatch = false;
            let schoolPending = false;

            Object.keys(multiDb.schools).forEach(npsnKey => {
                if (passwordMatch || schoolPending) return;
                const school = normalizeSchoolData(multiDb.schools[npsnKey], npsnKey);
                
                if (school && Array.isArray(school.wali)) {
                    const wObj = school.wali.find(w => {
                        if (!w) return false;
                        const uname = w.username ? String(w.username).trim().toLowerCase() : `${npsnKey}-${w.kelas}`.toLowerCase();
                        return uname === userInput.toLowerCase();
                    });

                    if (wObj) {
                        waliFound = true;
                        if (school.status === 'pending') {
                            schoolPending = true;
                            alert(`Akun sekolah ${school.sekolah.namaSekolah} belum diaktifkan oleh Pemilik Aplikasi.`);
                            return;
                        }
                        if (String(wObj.pass || '').trim() === passInput) {
                            passwordMatch = true;
                            currentNpsn = npsnKey;
                            currentUserRole = 'wali';
                            currentWaliKelas = wObj.kelas;
                            selectedKelasFilter = wObj.kelas;
                            selectedAdmKelas = wObj.kelas;
                            currentSiswaUid = null;

                            sessionStorage.setItem('RAPOR_CURRENT_NPSN', currentNpsn);
                            sessionStorage.setItem('RAPOR_USER_ROLE', 'wali');
                            sessionStorage.setItem('RAPOR_WALI_KELAS', currentWaliKelas);
                            sessionStorage.removeItem('RAPOR_SUPERADMIN_IMPERSONATE');
                            sessionStorage.setItem('RAPOR_LOGGED_IN', 'true');

                            db = school;
                            getSelectedSiswa();
                            checkAuth();
                            renderView();
                        }
                    }
                }
            });

            if (schoolPending) return;

            if (waliFound && !passwordMatch) {
                alert('Password Wali Kelas salah! Periksa kembali huruf besar/kecil password Anda.');
                return;
            }

            if (!waliFound) {
                alert('Username tidak ditemukan!\n\n• Untuk Admin: ketik NPSN Sekolah (Contoh: 50102030)\n• Untuk Wali Kelas: ketik NPSN-KELAS (Contoh: 50102030-I)');
            }
        } catch (err) {
            console.error("Login Error:", err);
            alert("Terjadi kesalahan saat memproses login: " + err.message);
        }
    });
}

function logout() {
    sessionStorage.clear();
    location.reload();
}

async function switchTab(tabId) {
    if (isPublicSpmbMode) return;
    if (currentUserRole === 'superadmin') {
        renderSuperAdminPanel();
        return;
    }
    if (currentUserRole === 'wali' && (tabId === 'identitas-sekolah' || tabId === 'spmb')) {
        alert("Akses dibatasi. Menu ini hanya dapat dikelola oleh Admin Sekolah.");
        return;
    }

    let targetTab = tabId;
    if (tabId === 'identitas-siswa') {
        targetTab = 'administrasi';
        adminSubTab = 'siswa';
    } else if (tabId === 'capaian') {
        targetTab = 'administrasi';
        adminSubTab = 'nilai';
    }

    currentTab = targetTab;
    const container = document.getElementById('content-container');
    if (container) {
        container.classList.remove('morph-active');
        container.classList.add('morph-enter');

        setTimeout(() => {
            renderView();
            container.classList.remove('morph-enter');
            container.classList.add('morph-active');
            if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 150);
    }

    const topMap = {
        'dashboard': 'top-tab-dashboard',
        'sampul': 'top-tab-sampul',
        'identitas-sekolah': 'top-tab-identitas',
        'identitas-wali': 'top-tab-identitas',
        'administrasi': 'top-tab-administrasi',
        'spmb': 'top-tab-spmb',
        'backup': 'top-tab-backup',
        'panduan': 'top-tab-panduan'
    };

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.className = 'tab-btn px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white transition-all';
    });
    const activeTopId = topMap[targetTab] || `top-tab-${targetTab.split('-')[0]}`;
    const activeTop = document.getElementById(activeTopId);
    if (activeTop) activeTop.className = 'tab-btn px-4 py-2 text-xs font-medium rounded-lg text-white bg-blue-600 shadow-md transition-all';

    document.querySelectorAll('.side-btn').forEach(btn => {
        btn.className = 'side-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800/60 hover:text-white transition-all';
    });
    const activeSide = document.getElementById(`side-tab-${targetTab}`);
    if (activeSide) activeSide.className = 'side-btn w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-blue-400 bg-blue-600/10 border border-blue-500/20 transition-all';
}

function calculateRanksForKelas(kelasTarget) {
    if (!db || !Array.isArray(db.siswa)) return {};
    const siswaInKelas = db.siswa.filter(s => s.kelas === kelasTarget);
    
    const siswaTotals = siswaInKelas.map(siswa => {
        const nilaiObj = Array.isArray(db.nilai) ? db.nilai.find(n => isNilaiMatchSiswa(n, siswa)) : null;
        let total = 0;
        let count = 0;
        if (nilaiObj && nilaiObj.mapel) {
            Object.values(nilaiObj.mapel).forEach(m => {
                if (m.nilai !== '' && m.nilai !== null && !isNaN(m.nilai)) {
                    total += parseFloat(m.nilai);
                    count++;
                }
            });
        }
        return { uid: siswa.uid, total, count };
    });

    siswaTotals.sort((a, b) => b.total - a.total);

    const ranks = {};
    siswaTotals.forEach((item, index) => {
        ranks[item.uid] = item.total > 0 ? (index + 1) : '-';
    });

    return ranks;
}

function getSiswaRank(siswa) {
    if (!siswa) return '-';
    const ranks = calculateRanksForKelas(siswa.kelas);
    const r = ranks[siswa.uid];
    return r !== undefined ? r : '-';
}

function checkKelengkapanSiswa(siswa) {
    if (!siswa) return { status: false, persentase: 0 };
    
    const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(siswa.kelas);
    const listMapel = isKelasTinggi ? [...MAPEL_KOLOM_A, ...MAPEL_KOLOM_B] : [...MAPEL_KOLOM_A.filter(m => m !== 'IPAS'), ...MAPEL_KOLOM_B];
    
    const nilaiObj = Array.isArray(db.nilai) ? db.nilai.find(n => isNilaiMatchSiswa(n, siswa)) : null;
    if (!nilaiObj || !nilaiObj.mapel) return { status: false, persentase: 0 };

    let terisi = 0;
    listMapel.forEach(m => {
        if (nilaiObj.mapel[m] && nilaiObj.mapel[m].nilai !== '' && nilaiObj.mapel[m].nilai !== null) {
            terisi++;
        }
    });

    const persentase = Math.round((terisi / listMapel.length) * 100);
    return { status: persentase === 100, persentase };
}

// === PEMUAT VIEW MODULAR ASINKRONUS ===
async function loadView(fileName) {
    try {
        const response = await fetch(`views/${fileName}`);
        if (response.ok) {
            return await response.text();
        }
        return `<p class="text-red-400 p-4">Gagal memuat tampilan views/${fileName}</p>`;
    } catch (err) {
        return `<p class="text-red-400 p-4">Error memuat tampilan: ${err.message}</p>`;
    }
}

async function renderView() {
    if (!db || isPublicSpmbMode) return;
    normalizeSchoolData(db, currentNpsn);
    const container = document.getElementById('content-container');
    if (!container) return;

    switch (currentTab) {
        case 'dashboard': 
            container.innerHTML = await loadView('dashboard.html');
            initDashboardData();
            break;
        case 'sampul': 
            container.innerHTML = await loadView('sampul.html');
            initSampulData();
            break;
        case 'identitas-sekolah': 
            container.innerHTML = await loadView('identitas-sekolah.html');
            initSekolahData();
            break;
        case 'identitas-wali': 
            container.innerHTML = await loadView('identitas-wali.html');
            initWaliTable();
            break;
        case 'identitas-siswa':
            currentTab = 'administrasi';
            adminSubTab = 'siswa';
            container.innerHTML = await loadView('administrasi.html');
            initAdministrasiData();
            break;
        case 'capaian':
            currentTab = 'administrasi';
            adminSubTab = 'nilai';
            container.innerHTML = await loadView('administrasi.html');
            initAdministrasiData();
            break;
        case 'administrasi':
            container.innerHTML = await loadView('administrasi.html');
            initAdministrasiData();
            break;
        case 'spmb':
            container.innerHTML = await loadView('spmb.html');
            initAdminSpmbData();
            break;
        case 'backup': 
            container.innerHTML = await loadView('backup.html');
            break;
        case 'panduan': 
            container.innerHTML = await loadView('panduan.html');
            break;
        default: 
            container.innerHTML = await loadView('dashboard.html');
            initDashboardData();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// === FUNGSI INISIALISASI ELEMEN VIEW MODULAR ===

function initDashboardData() {
    if (!db) return;
    const elTotal = document.getElementById('dash-total-siswa');
    const elSekolah = document.getElementById('dash-nama-sekolah');
    const elNpsn = document.getElementById('dash-npsn-sekolah');
    const elTahun = document.getElementById('dash-tahun-ajaran');
    const elSem = document.getElementById('dash-semester');

    const totalSiswaFilter = currentUserRole === 'wali' 
        ? db.siswa.filter(s => s.kelas === currentWaliKelas).length 
        : db.siswa.length;

    if (elTotal) elTotal.innerHTML = `${totalSiswaFilter} <span class="text-xs font-normal text-slate-400">Siswa ${currentUserRole === 'wali' ? 'Kelas ' + currentWaliKelas : ''}</span>`;
    if (elSekolah) elSekolah.innerText = db.sekolah.namaSekolah;
    if (elNpsn) elNpsn.innerText = db.sekolah.npsn || currentNpsn;
    if (elTahun) elTahun.innerText = db.sekolah.tahunAjaran;
    if (elSem) elSem.innerText = `Semester: ${db.sekolah.semester}`;

    const targetSiswaList = currentUserRole === 'wali' 
        ? db.siswa.filter(s => s.kelas === currentWaliKelas)
        : db.siswa;

    const counts = { 'A': 0, 'B': 0, 'C': 0, 'D': 0, 'E': 0 };
    let totalNilaiMasuk = 0;

    targetSiswaList.forEach(s => {
        const n = db.nilai.find(x => isNilaiMatchSiswa(x, s));
        if (n && n.mapel) {
            Object.values(n.mapel).forEach(m => {
                if (m.nilai !== '' && m.nilai !== null && !isNaN(m.nilai)) {
                    const details = getNilaiDetails(m.nilai);
                    const p = details.predikat.replace('+', '');
                    if (counts[p] !== undefined) counts[p]++;
                    totalNilaiMasuk++;
                }
            });
        }
    });

    const elStatPredikat = document.getElementById('dash-stat-predikat');
    if (elStatPredikat) {
        elStatPredikat.innerHTML = ['A', 'B', 'C', 'D', 'E'].map(p => {
            const pct = totalNilaiMasuk > 0 ? Math.round((counts[p] / totalNilaiMasuk) * 100) : 0;
            const color = p === 'A' ? 'bg-emerald-500' : p === 'B' ? 'bg-blue-500' : p === 'C' ? 'bg-amber-500' : 'bg-rose-500';
            return `
                <div>
                    <div class="flex justify-between text-xs mb-1">
                        <span class="text-slate-300 font-bold">Predikat ${p}</span>
                        <span class="text-slate-400">${counts[p]} Nilai (${pct}%)</span>
                    </div>
                    <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div class="h-full ${color} transition-all duration-500" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    let lengkapCount = 0;
    targetSiswaList.forEach(s => {
        if (checkKelengkapanSiswa(s).status) lengkapCount++;
    });

    const totalSiswa = targetSiswaList.length;
    const pctLengkap = totalSiswa > 0 ? Math.round((lengkapCount / totalSiswa) * 100) : 0;

    const elStatKelengkapan = document.getElementById('dash-stat-kelengkapan');
    if (elStatKelengkapan) {
        elStatKelengkapan.innerHTML = `
            <div class="flex justify-between items-center text-xs">
                <span class="text-slate-300">Siswa Rapor Lengkap:</span>
                <span class="font-bold text-emerald-400 text-sm">${lengkapCount} / ${totalSiswa} Siswa</span>
            </div>
            <div class="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-500 transition-all duration-500" style="width: ${pctLengkap}%"></div>
            </div>
            <p class="text-[11px] text-slate-400">${pctLengkap}% seluruh data nilai mata pelajaran telah terisi penuh.</p>
        `;
    }
}

function initSampulData() {
    if (!db) return;
    const filteredSiswa = getActiveFilteredSiswa();
    const siswa = getSelectedSiswa() || { nama: '................', nis: '-', nisn: '-' };
    
    const selectSampul = document.getElementById('sampul-siswa-select');
    if (selectSampul) {
        selectSampul.innerHTML = filteredSiswa.map((s) => {
            return `<option value="${s.uid}" ${s.uid === siswa.uid ? 'selected' : ''}>${s.nama} (Kelas ${s.kelas})</option>`;
        }).join('');
    }

    const elLogo = document.getElementById('sampul-logo');
    const elNama = document.getElementById('sampul-nama-siswa');
    const elNis = document.getElementById('sampul-nis-nisn');
    const elYayasan = document.getElementById('sampul-yayasan');
    const elSekolah = document.getElementById('sampul-sekolah');
    const elTahun = document.getElementById('sampul-tahun');

    if (elLogo) elLogo.src = db.sekolah.logoUrl;
    if (elNama) elNama.innerText = siswa.nama;
    if (elNis) elNis.innerText = `${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}`;
    if (elYayasan) elYayasan.innerText = db.sekolah.pemerintahYayasan;
    if (elSekolah) elSekolah.innerText = db.sekolah.namaSekolah;
    if (elTahun) elTahun.innerText = `TAHUN AJARAN ${db.sekolah.tahunAjaran}`;
}

// === FUNGSI CETAK SAMPUL RAPOR F4 ===
function printSampulF4() {
    if (!db || !db.sekolah) {
        alert("Data sekolah belum dimuat.");
        return;
    }
    const siswa = getSelectedSiswa() || { nama: '................', nis: '-', nisn: '-', kelas: '-' };
    const sek = db.sekolah;
    const logoSrc = new URL(sek.logoUrl || 'assets/img/logo-tutwuri.png', window.location.href).href;

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser. Harap izinkan pop-up untuk mencetak.");
        return;
    }

    printWin.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Sampul Rapor - ${siswa.nama}</title>
            <style>
                @page { size: 215mm 330mm; margin: 12.7mm; }
                @media print { html, body { width: 215mm; height: 330mm; } }
                html, body { width: 100%; max-width: 189.6mm; margin: 0 auto; padding: 0; box-sizing: border-box; }
                body {
                    font-family: 'Times New Roman', serif;
                    text-align: center;
                    color: #000;
                    padding: 12mm 8mm;
                    height: 304mm;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    align-items: center;
                }
                .judul-1 { font-size: 24pt; font-weight: bold; letter-spacing: 2px; text-transform: uppercase; margin: 0; }
                .judul-2 { font-size: 16pt; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; margin: 8px 0 0 0; }
                .judul-3 { font-size: 18pt; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; margin: 4px 0 0 0; }
                .logo { height: 195px; width: auto; object-fit: contain; margin: 0 auto 36px auto; display: block; }
                .label-siswa { font-size: 13pt; margin: 0 0 8px 0; }
                .nama-siswa { font-size: 18pt; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 22px 0; }
                .nis-siswa { font-size: 15pt; font-weight: bold; margin: 0; }
                .footer-yayasan { font-size: 12pt; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; margin: 0 0 6px 0; }
                .footer-sekolah { font-size: 18pt; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; margin: 0 0 14px 0; }
                .footer-tahun { font-size: 12pt; font-weight: bold; text-transform: uppercase; margin: 0; }
            </style>
        </head>
        <body>
            <div style="padding-top: 10px;">
                <h1 class="judul-1">LAPORAN</h1>
                <h2 class="judul-2">HASIL PENCAPAIAN KOMPETENSI PESERTA DIDIK</h2>
                <h2 class="judul-3">SEKOLAH DASAR (SD)</h2>
            </div>

            <div style="width: 100%; margin: auto 0;">
                <img src="${logoSrc}" class="logo" onerror="this.style.display='none'">
                <p class="label-siswa">Nama Peserta Didik :</p>
                <p class="nama-siswa">${siswa.nama}</p>
                <p class="label-siswa">NIS / NISN :</p>
                <p class="nis-siswa">${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}</p>
            </div>

            <div style="width: 100%; padding-bottom: 10px;">
                <p class="footer-yayasan">${sek.pemerintahYayasan || '-'}</p>
                <p class="footer-sekolah">${sek.namaSekolah || '-'}</p>
                <p class="footer-tahun">TAHUN AJARAN ${sek.tahunAjaran || '-'}</p>
            </div>
            <script>
                window.onload = function() {
                    setTimeout(function() { window.print(); }, 250);
                };
            <\/script>
        </body>
        </html>
    `);
    printWin.document.close();
}
function printSampul() { printSampulF4(); }
function cetakSampul() { printSampulF4(); }

function initSekolahData() {
    if (!db) return;
    if (currentUserRole === 'wali') {
        alert("Menu Identitas Sekolah hanya dapat diubah oleh Admin Sekolah.");
        switchTab('dashboard');
        return;
    }
    if (document.getElementById('sek-yayasan')) document.getElementById('sek-yayasan').value = db.sekolah.pemerintahYayasan || '';
    if (document.getElementById('sek-nama')) document.getElementById('sek-nama').value = db.sekolah.namaSekolah || '';
    if (document.getElementById('sek-alamat')) document.getElementById('sek-alamat').value = db.sekolah.alamat || '';
    if (document.getElementById('sek-kodepos')) document.getElementById('sek-kodepos').value = db.sekolah.kodePosTelp || '';
    if (document.getElementById('sek-desa')) document.getElementById('sek-desa').value = db.sekolah.desaKelurahan || '';
    if (document.getElementById('sek-kecamatan')) document.getElementById('sek-kecamatan').value = db.sekolah.kecamatan || '';
    if (document.getElementById('sek-kabupaten')) document.getElementById('sek-kabupaten').value = db.sekolah.kabupaten || '';
    if (document.getElementById('sek-provinsi')) document.getElementById('sek-provinsi').value = db.sekolah.provinsi || '';
    if (document.getElementById('sek-logo')) document.getElementById('sek-logo').value = db.sekolah.logoUrl || '';
    if (document.getElementById('sek-tahun')) document.getElementById('sek-tahun').value = db.sekolah.tahunAjaran || '';
    if (document.getElementById('sek-semester')) document.getElementById('sek-semester').value = db.sekolah.semester || '';
    if (document.getElementById('sek-kepsek')) document.getElementById('sek-kepsek').value = db.sekolah.kepsekNama || '';
    if (document.getElementById('sek-nip')) document.getElementById('sek-nip').value = db.sekolah.kepsekNip || '';
    if (document.getElementById('sek-tempat-cetak')) document.getElementById('sek-tempat-cetak').value = db.sekolah.tempatTanggalCetak || '';
}

function saveIdentitasSekolah() {
    if (!db || !db.sekolah) return;
    if (currentUserRole === 'wali') {
        alert("Akses ditolak. Hanya Admin Sekolah yang dapat menyimpan data identitas sekolah.");
        return;
    }

    db.sekolah.pemerintahYayasan = document.getElementById('sek-yayasan')?.value || '';
    db.sekolah.namaSekolah = document.getElementById('sek-nama')?.value || '';
    db.sekolah.alamat = document.getElementById('sek-alamat')?.value || '';
    db.sekolah.kodePosTelp = document.getElementById('sek-kodepos')?.value || '';
    db.sekolah.desaKelurahan = document.getElementById('sek-desa')?.value || '';
    db.sekolah.kecamatan = document.getElementById('sek-kecamatan')?.value || '';
    db.sekolah.kabupaten = document.getElementById('sek-kabupaten')?.value || '';
    db.sekolah.provinsi = document.getElementById('sek-provinsi')?.value || '';
    db.sekolah.logoUrl = document.getElementById('sek-logo')?.value || '';
    db.sekolah.tahunAjaran = document.getElementById('sek-tahun')?.value || '';
    db.sekolah.semester = document.getElementById('sek-semester')?.value || '';
    db.sekolah.kepsekNama = document.getElementById('sek-kepsek')?.value || '';
    db.sekolah.kepsekNip = document.getElementById('sek-nip')?.value || '';
    db.sekolah.tempatTanggalCetak = document.getElementById('sek-tempat-cetak')?.value || '';

    saveDB('full');
    alert("Data Identitas Sekolah berhasil disimpan!");
}

function printIdentitasSekolah() {
    if (!db || !db.sekolah) {
        alert("Data sekolah tidak ditemukan.");
        return;
    }
    const sek = db.sekolah;
    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    printWin.document.write(`
        <html>
        <head>
            <title>Identitas Satuan Pendidikan - ${sek.namaSekolah}</title>
            <style>
                @page { size: 215mm 330mm; margin: 15mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11pt; line-height: 1.6; color: #000; }
                h2 { text-align: center; text-transform: uppercase; font-size: 14pt; margin-bottom: 25px; font-weight: bold; border-bottom: 2px solid #000; padding-bottom: 5px; }
                table { width: 100%; border-collapse: collapse; margin-top: 10px; }
                td { padding: 6px 4px; vertical-align: top; }
                .ttd-box { float: right; text-align: center; margin-top: 40px; width: 250px; }
            </style>
        </head>
        <body onload="window.print()">
            <h2>IDENTITAS SATUAN PENDIDIKAN</h2>
            <table>
                <tr><td width="35">1.</td><td width="220">Nama Sekolah</td><td width="15">:</td><td style="font-weight:bold;">${sek.namaSekolah}</td></tr>
                <tr><td>2.</td><td>NPSN</td><td>:</td><td>${sek.npsn || '-'}</td></tr>
                <tr><td>3.</td><td>Pemerintah / Yayasan</td><td>:</td><td>${sek.pemerintahYayasan}</td></tr>
                <tr><td>4.</td><td>Alamat Sekolah</td><td>:</td><td>${sek.alamat}</td></tr>
                <tr><td>5.</td><td>Kode Pos / Telepon</td><td>:</td><td>${sek.kodePosTelp}</td></tr>
                <tr><td>6.</td><td>Desa / Kelurahan</td><td>:</td><td>${sek.desaKelurahan}</td></tr>
                <tr><td>7.</td><td>Kecamatan</td><td>:</td><td>${sek.kecamatan}</td></tr>
                <tr><td>8.</td><td>Kabupaten / Kota</td><td>:</td><td>${sek.kabupaten}</td></tr>
                <tr><td>9.</td><td>Provinsi</td><td>:</td><td>${sek.provinsi}</td></tr>
                <tr><td>10.</td><td>Situs Web (Website)</td><td>:</td><td>${sek.website || '-'}</td></tr>
                <tr><td>11.</td><td>Email Sekolah</td><td>:</td><td>${sek.email || '-'}</td></tr>
                <tr><td>12.</td><td>Nama Kepala Sekolah</td><td>:</td><td style="font-weight:bold;">${sek.kepsekNama}</td></tr>
                <tr><td>13.</td><td>NIP Kepala Sekolah</td><td>:</td><td>${sek.kepsekNip}</td></tr>
            </table>

            <div style="margin-top: 40px; clear: both;">
                <div class="ttd-box">
                    <p>${sek.tempatTanggalCetak}</p>
                    <p>Kepala Sekolah,</p>
                    <br><br><br><br>
                    <p><strong><u>${sek.kepsekNama}</u></strong></p>
                    <p>NIP. ${sek.kepsekNip}</p>
                </div>
            </div>
        </body>
        </html>
    `);
    printWin.document.close();
}

// === TABEL BIODATA SISWA (MENGGUNAKAN UID UNIK & TERKUNCI PER KELAS) ===
function initSiswaTable() {
    if (!db) return;
    db.siswa.sort((a, b) => (a.nama || '').localeCompare(b.nama || ''));

    if (currentUserRole === 'wali') {
        selectedKelasFilter = currentWaliKelas;
        selectedAdmKelas = currentWaliKelas;
    }

    const filteredSiswa = getActiveFilteredSiswa();
    const tbody = document.getElementById('table-body-siswa');

    const filterEl = document.getElementById('filter-kelas-siswa') || document.getElementById('filter-adm-kelas');
    if (filterEl) {
        filterEl.value = currentTab === 'administrasi' ? selectedAdmKelas : selectedKelasFilter;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }

    if (!tbody) return;

    if (filteredSiswa.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-500">Tidak ada data siswa untuk kelas ini.</td></tr>`;
        return;
    }

    tbody.innerHTML = filteredSiswa.map((s, idx) => {
        const rank = getSiswaRank(s);
        const statKelengkapan = checkKelengkapanSiswa(s);
        const badgeKelengkapan = statKelengkapan.status 
            ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">100% Lengkap</span>`
            : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">${statKelengkapan.persentase}% Terisi</span>`;

        return `
            <tr>
                <td class="p-3">${idx + 1}</td>
                <td class="p-3 font-semibold text-white">
                    <div>${s.nama}</div>
                    <div class="mt-1">${badgeKelengkapan}</div>
                </td>
                <td class="p-3">${formatDisplayId(s.nis)} / ${formatDisplayId(s.nisn)}</td>
                <td class="p-3 font-bold text-blue-400">Kelas ${s.kelas}</td>
                <td class="p-3 text-center">
                    <span class="px-2.5 py-1 rounded-full text-xs font-extrabold ${rank !== '-' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-500'}">
                        Peringkat ${rank}
                    </span>
                </td>
                <td class="p-3">${s.jk}</td>
                <td class="p-3 text-center space-x-2">
                    <button type="button" onclick="openSiswaModal('${s.uid}')" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white text-xs rounded">Edit</button>
                    <button type="button" onclick="deleteSiswa('${s.uid}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs rounded">Hapus</button>
                    <button type="button" onclick="printLembarIdentitas('${s.uid}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded">Cetak</button>
                </td>
            </tr>
        `;
    }).join('');
}

// === FUNGSI CETAK LEMBAR IDENTITAS SISWA (TERKUNCI BY UID & KELAS) ===
function printLembarIdentitas(uidOrIdx) {
    if (!db || !db.siswa) {
        alert("Data siswa tidak ditemukan.");
        return;
    }
    const s = typeof uidOrIdx === 'string'
        ? db.siswa.find(x => x.uid === uidOrIdx)
        : db.siswa[uidOrIdx];

    if (!s) {
        alert("Data siswa tidak ditemukan.");
        return;
    }
    if (currentUserRole === 'wali' && s.kelas !== currentWaliKelas) {
        alert(`Akses dikunci! Anda hanya dapat mencetak biodata siswa Kelas ${currentWaliKelas}.`);
        return;
    }

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    printWin.document.write(`
        <html>
        <head>
            <title>Identitas Peserta Didik - ${s.nama}</title>
            <style>
                @page { size: 215mm 330mm; margin: 12.7mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11pt; line-height: 1.4; color: #000; }
                h2 { text-align: center; text-transform: uppercase; font-size: 13pt; margin-bottom: 20px; font-weight: bold; }
                table { width: 100%; border-collapse: collapse; }
                td { padding: 4px; vertical-align: top; }
                .photo-box { width: 3cm; height: 4cm; border: 1px solid #000; text-align: center; line-height: 4cm; float: left; margin-top: 20px; }
                .ttd-box { float: right; text-align: center; margin-top: 20px; width: 250px; }
            </style>
        </head>
        <body onload="window.print()">
            <h2>KETERANGAN TENTANG DIRI PESERTA DIDIK</h2>
            <table>
                <tr><td width="30">1.</td><td width="200">Nama Peserta Didik (Lengkap)</td><td width="10">:</td><td style="font-weight:bold;">${s.nama}</td></tr>
                <tr><td>2.</td><td>NIS / NISN</td><td>:</td><td>${formatDisplayId(s.nis)} / ${formatDisplayId(s.nisn)}</td></tr>
                <tr><td>3.</td><td>Tempat, Tanggal Lahir</td><td>:</td><td>${s.ttl}</td></tr>
                <tr><td>4.</td><td>Jenis Kelamin</td><td>:</td><td>${s.jk}</td></tr>
                <tr><td>5.</td><td>Agama</td><td>:</td><td>${s.agama}</td></tr>
                <tr><td>6.</td><td>Status dalam Keluarga</td><td>:</td><td>${s.statusKeluarga}</td></tr>
                <tr><td>7.</td><td>Anak Ke-</td><td>:</td><td>${s.anakKe}</td></tr>
                <tr><td>8.</td><td>Alamat Peserta Didik</td><td>:</td><td>${s.alamat}</td></tr>
                <tr><td>9.</td><td>Nomor Telepon Rumah</td><td>:</td><td>${s.telp}</td></tr>
                <tr><td>10.</td><td>Sekolah Asal (TK)</td><td>:</td><td>${s.sekolahAsal}</td></tr>
                <tr><td>11.</td><td>Diterima di Sekolah Ini</td><td>:</td><td>Kelas ${s.diterimaKelas}, Tanggal ${s.diterimaTanggal}</td></tr>
                <tr><td>12.</td><td>Nama Orang Tua</td><td>:</td><td>a. Ayah: ${s.ayah}<br>b. Ibu: ${s.ibu}</td></tr>
                <tr><td>13.</td><td>Alamat Orang Tua</td><td>:</td><td>${s.alamatOrangTua}</td></tr>
                <tr><td>14.</td><td>Pekerjaan Orang Tua</td><td>:</td><td>a. Ayah: ${s.pekerjaanAyah}<br>b. Ibu: ${s.pekerjaanIbu}</td></tr>
                <tr><td>15.</td><td>Nama Wali Peserta Didik</td><td>:</td><td>${s.namaWali}</td></tr>
                <tr><td>16.</td><td>Alamat Wali</td><td>:</td><td>${s.alamatWali}</td></tr>
                <tr><td>17.</td><td>Pekerjaan Wali</td><td>:</td><td>${s.pekerjaanWali}</td></tr>
            </table>

            <div style="margin-top: 30px; clear: both;">
                <div class="photo-box">Pasfoto 3x4</div>
                <div class="ttd-box">
                    <p>${db.sekolah.tempatTanggalCetak}</p>
                    <p>Kepala Sekolah,</p>
                    <br><br><br>
                    <p><strong><u>${db.sekolah.kepsekNama}</u></strong></p>
                    <p>NIP. ${db.sekolah.kepsekNip}</p>
                </div>
            </div>
        </body>
        </html>
    `);
    printWin.document.close();
}

// === UNDUH FORM BIODATA PESERTA DIDIK (CSV) ===
function downloadFormBiodata() {
    if (!db || !db.sekolah) {
        alert("Data sekolah belum dimuat.");
        return;
    }

    const activeFilter = currentTab === 'administrasi' ? selectedAdmKelas : selectedKelasFilter;
    const kelasLabel = currentUserRole === 'wali'
        ? `Kelas_${currentWaliKelas}`
        : (activeFilter !== 'SEMUA' ? `Kelas_${activeFilter}` : 'Semua_Kelas');

    const headers = [
        'No', 'Kelas', 'NIS', 'NISN', 'Nama Lengkap Peserta Didik', 'Tempat Tanggal Lahir',
        'Jenis Kelamin (Laki-Laki/Perempuan)', 'Agama', 'Status dalam Keluarga', 'Anak Ke-',
        'Alamat Peserta Didik', 'Nomor Telepon', 'Sekolah Asal (TK)', 'Diterima di Kelas',
        'Tanggal Diterima', 'Nama Ayah', 'Nama Ibu', 'Alamat Orang Tua',
        'Pekerjaan Ayah', 'Pekerjaan Ibu', 'Nama Wali (Jika Ada)', 'Alamat Wali', 'Pekerjaan Wali'
    ];

    const existingSiswa = getActiveFilteredSiswa();
    const rows = existingSiswa.length > 0
        ? existingSiswa.map((s, idx) => [
            idx + 1, s.kelas || '', formatDisplayId(s.nis), formatDisplayId(s.nisn), s.nama || '', s.ttl || '',
            s.jk || '', s.agama || '', s.statusKeluarga || '', s.anakKe || '',
            s.alamat || '', s.telp || '', s.sekolahAsal || '', s.diterimaKelas || '',
            s.diterimaTanggal || '', s.ayah || '', s.ibu || '', s.alamatOrangTua || '',
            s.pekerjaanAyah || '', s.pekerjaanIbu || '', s.namaWali || '-', s.alamatWali || '-', s.pekerjaanWali || '-'
        ])
        : Array.from({ length: 10 }, (_, i) => [
            i + 1, currentUserRole === 'wali' ? currentWaliKelas : (activeFilter !== 'SEMUA' ? activeFilter : ''), '-', '-', '', '',
            '', '', 'Anak Kandung', '', '', '', '', 'I', '', '', '', '', '', '', '-', '-', '-'
        ]);

    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const csvContent = '\uFEFF' + [
        headers.map(escapeCsv).join(';'),
        ...rows.map(r => r.map(escapeCsv).join(';'))
    ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FORM_BIODATA_SISWA_${(db.sekolah.namaSekolah || 'SD').replace(/\s+/g, '_')}_${kelasLabel}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
function unduhFormBiodata() { downloadFormBiodata(); }
function exportBiodataTemplate() { downloadFormBiodata(); }
function downloadTemplateBiodata() { downloadFormBiodata(); }
function downloadFormBiodataCSV() { downloadFormBiodata(); }

// === UNDUH & UPLOAD FORM NILAI RAPOR (CSV PER KELAS) ===
function downloadFormNilai() {
    if (!db || !db.sekolah) {
        alert("Data sekolah belum dimuat.");
        return;
    }

    const filteredSiswa = getActiveFilteredSiswa();
    const activeFilter = currentTab === 'administrasi' ? selectedAdmKelas : selectedKelasFilter;
    const kelasLabel = currentUserRole === 'wali'
        ? `Kelas_${currentWaliKelas}`
        : (activeFilter !== 'SEMUA' ? `Kelas_${activeFilter}` : 'Semua_Kelas');

    const mapelHeaders = [];
    ALL_MAPEL_HEADER.forEach(m => {
        mapelHeaders.push(`${m} [UH1]`, `${m} [UH2]`, `${m} [UH3]`, `${m} [UTS]`, `${m} [UAS]`, `${m} [Rata2]`);
    });

    const headers = [
        'No', 'Kelas', 'NIS', 'NISN', 'Nama Peserta Didik',
        ...mapelHeaders,
        'Ekstra 1 (Nama)', 'Ekstra 1 (Predikat)', 'Ekstra 1 (Ket)',
        'Ekstra 2 (Nama)', 'Ekstra 2 (Predikat)', 'Ekstra 2 (Ket)',
        'Ekstra 3 (Nama)', 'Ekstra 3 (Predikat)', 'Ekstra 3 (Ket)',
        'Sakit (Hari)', 'Izin (Hari)', 'Tanpa Keterangan (Hari)', 'Catatan Wali Kelas'
    ];

    const rows = filteredSiswa.length > 0
        ? filteredSiswa.map((s, idx) => {
            const nObj = (db.nilai || []).find(n => isNilaiMatchSiswa(n, s)) || { mapel: {}, ekstra: [], absensi: {}, catatan: '' };
            const nilaiCols = [];
            ALL_MAPEL_HEADER.forEach(m => {
                const mData = nObj.mapel?.[m] || {};
                nilaiCols.push(
                    mData.uh1 ?? '', mData.uh2 ?? '', mData.uh3 ?? '',
                    mData.uts ?? '', mData.uas ?? '', mData.nilai ?? ''
                );
            });
            const e0 = nObj.ekstra?.[0] || { nama: 'Pramuka', predikat: '', ket: '' };
            const e1 = nObj.ekstra?.[1] || { nama: 'UKS / Dokter Cilik', predikat: '', ket: '' };
            const e2 = nObj.ekstra?.[2] || { nama: 'Olahraga / Seni', predikat: '', ket: '' };

            return [
                idx + 1, s.kelas || '', formatDisplayId(s.nis), formatDisplayId(s.nisn), s.nama || '',
                ...nilaiCols,
                e0.nama, e0.predikat, e0.ket,
                e1.nama, e1.predikat, e1.ket,
                e2.nama, e2.predikat, e2.ket,
                nObj.absensi?.sakit ?? 0, nObj.absensi?.izin ?? 0, nObj.absensi?.alpa ?? 0,
                nObj.catatan || ''
            ];
        })
        : Array.from({ length: 10 }, (_, i) => [
            i + 1, currentUserRole === 'wali' ? currentWaliKelas : '', '-', '-', '',
            ...Array(ALL_MAPEL_HEADER.length * 6).fill(''),
            'Pramuka', '', '', 'UKS / Dokter Cilik', '', '', 'Olahraga / Seni', '', '',
            0, 0, 0, ''
        ]);

    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const csvContent = '\uFEFF' + [
        headers.map(escapeCsv).join(';'),
        ...rows.map(r => r.map(escapeCsv).join(';'))
    ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FORM_NILAI_RAPOR_${(db.sekolah.namaSekolah || 'SD').replace(/\s+/g, '_')}_${kelasLabel}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
function unduhFormNilai() { downloadFormNilai(); }
function exportNilaiTemplate() { downloadFormNilai(); }
function downloadTemplateNilai() { downloadFormNilai(); }
function downloadFormNilaiCSV() { downloadFormNilai(); }

function uploadFormNilaiCSV(event) {
    if (!db) return;
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const text = e.target.result.replace(/^\uFEFF/, '');
            const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
            if (lines.length < 2) {
                alert("File nilai kosong atau tidak memiliki baris data!");
                return;
            }

            const delimiter = lines[0].includes(';') ? ';' : ',';
            const parseLine = (row) => {
                const res = [];
                let cur = '', inQuotes = false;
                for (let i = 0; i < row.length; i++) {
                    const ch = row[i];
                    if (ch === '"') {
                        if (inQuotes && row[i + 1] === '"') { cur += '"'; i++; }
                        else { inQuotes = !inQuotes; }
                    } else if (ch === delimiter && !inQuotes) {
                        res.push(cur.trim()); cur = '';
                    } else {
                        cur += ch;
                    }
                }
                res.push(cur.trim());
                return res;
            };

            if (!Array.isArray(db.nilai)) db.nilai = [];
            let jumlahTerupdate = 0;

            for (let i = 1; i < lines.length; i++) {
                const cols = parseLine(lines[i]);
                const kelasCsv = (cols[1] || '').trim().toUpperCase();
                const nisnCsv = isBlankId(cols[3]) ? '-' : String(cols[3]).trim();
                const namaCsv = (cols[4] || '').trim();
                if (!namaCsv) continue;

                if (currentUserRole === 'wali' && kelasCsv && kelasCsv !== currentWaliKelas) continue;

                const siswa = db.siswa.find(s =>
                    (!isBlankId(nisnCsv) && !isBlankId(s.nisn) && String(s.nisn).trim() === nisnCsv) ||
                    (s.nama.toLowerCase() === namaCsv.toLowerCase() && (!kelasCsv || s.kelas === kelasCsv))
                );
                if (!siswa) continue;

                let nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, siswa));
                if (!nilaiObj) {
                    nilaiObj = {
                        nisn: getSiswaRelationKey(siswa),
                        siswaUid: siswa.uid,
                        mapel: {},
                        ekstra: [],
                        absensi: { sakit: '0', izin: '0', alpa: '0' },
                        catatan: '',
                        keputusan: 'Naik Kelas'
                    };
                    db.nilai.push(nilaiObj);
                }
                if (!nilaiObj.mapel) nilaiObj.mapel = {};

                let colIdx = 5;
                ALL_MAPEL_HEADER.forEach(m => {
                    const parseNum = (v) => (v !== undefined && v !== '' && !isNaN(v)) ? parseFloat(v) : '';
                    const uh1 = parseNum(cols[colIdx]);
                    const uh2 = parseNum(cols[colIdx + 1]);
                    const uh3 = parseNum(cols[colIdx + 2]);
                    const uts = parseNum(cols[colIdx + 3]);
                    const uas = parseNum(cols[colIdx + 4]);
                    let rata2 = parseNum(cols[colIdx + 5]);

                    const validNums = [uh1, uh2, uh3, uts, uas].filter(v => v !== '');
                    if (rata2 === '' && validNums.length > 0) {
                        rata2 = Math.round(validNums.reduce((a, b) => a + b, 0) / validNums.length);
                    }

                    nilaiObj.mapel[m] = { kkm: 70, uh1, uh2, uh3, uts, uas, nilai: rata2 };
                    colIdx += 6;
                });

                if (cols.length > colIdx) {
                    nilaiObj.ekstra = [
                        { nama: cols[colIdx] || 'Pramuka', predikat: cols[colIdx + 1] || 'A', ket: cols[colIdx + 2] || '' },
                        { nama: cols[colIdx + 3] || 'UKS / Dokter Cilik', predikat: cols[colIdx + 4] || 'B', ket: cols[colIdx + 5] || '' },
                        { nama: cols[colIdx + 6] || 'Olahraga / Seni', predikat: cols[colIdx + 7] || 'A', ket: cols[colIdx + 8] || '' }
                    ];
                    colIdx += 9;
                }

                if (cols.length > colIdx) {
                    nilaiObj.absensi = {
                        sakit: cols[colIdx] !== '' ? String(cols[colIdx]) : '0',
                        izin: cols[colIdx + 1] !== '' ? String(cols[colIdx + 1]) : '0',
                        alpa: cols[colIdx + 2] !== '' ? String(cols[colIdx + 2]) : '0'
                    };
                    if (cols[colIdx + 3] !== undefined && cols[colIdx + 3] !== '') {
                        nilaiObj.catatan = cols[colIdx + 3];
                    }
                }

                jumlahTerupdate++;
            }

            saveDB('nilai');
            event.target.value = '';
            renderView();
            alert(`Impor Nilai Kolektif Berhasil!\n\nTotal data nilai siswa yang diperbarui: ${jumlahTerupdate} siswa.`);
        } catch (err) {
            alert("Gagal memproses file nilai: " + err.message);
        }
    };
    reader.readAsText(file);
}

function initWaliTable() {
    if (!db) return;
    const tbody = document.getElementById('table-body-wali');
    if (!tbody) return;

    const npsnAktif = db.sekolah.npsn || currentNpsn;

    tbody.innerHTML = db.wali.map((w, idx) => {
        const isDisabled = (currentUserRole === 'wali' && w.kelas !== currentWaliKelas) ? 'disabled' : '';
        const isPassHidden = currentUserRole === 'wali' ? 'type="password"' : 'type="text"';
        const displayUser = w.username || `${npsnAktif}-${w.kelas}`;

        return `
            <tr class="${isDisabled ? 'opacity-50 bg-slate-900/30' : ''}">
                <td class="p-3 font-bold text-blue-400">Kelas ${w.kelas}</td>
                <td class="p-3">
                    <input type="text" id="wali-nama-${idx}" value="${w.nama}" ${isDisabled} class="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white">
                </td>
                <td class="p-3">
                    <input type="text" id="wali-nip-${idx}" value="${w.nip}" ${isDisabled} class="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-white">
                </td>
                <td class="p-3">
                    <div class="text-[10px] text-slate-400 font-mono mb-0.5">User: ${displayUser}</div>
                    <input ${isPassHidden} id="wali-pass-${idx}" value="${w.pass}" ${isDisabled} class="w-full px-2 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300 font-bold text-xs">
                </td>
                <td class="p-3 text-center">
                    <button type="button" onclick="saveWali(${idx})" ${isDisabled} class="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded">
                        Simpan
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function initCapaianData() {
    if (!db) return;
    if (currentUserRole === 'wali') {
        selectedKelasFilter = currentWaliKelas;
        selectedAdmKelas = currentWaliKelas;
    }

    const filteredSiswa = getActiveFilteredSiswa();
    const activeSiswa = getSelectedSiswa();

    const selectSiswa = document.getElementById('siswa-select');
    const filterEl = document.getElementById('filter-kelas-nilai') || document.getElementById('filter-adm-kelas');

    if (filterEl) {
        filterEl.value = currentTab === 'administrasi' ? selectedAdmKelas : selectedKelasFilter;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }

    if (selectSiswa) {
        if (filteredSiswa.length === 0) {
            selectSiswa.innerHTML = `<option value="">-- Tidak ada siswa di kelas ini --</option>`;
        } else {
            selectSiswa.innerHTML = filteredSiswa.map((s) => {
                const isSelected = activeSiswa && activeSiswa.uid === s.uid;
                return `<option value="${s.uid}" ${isSelected ? 'selected' : ''}>${s.nama} (Kelas ${s.kelas})</option>`;
            }).join('');
        }
    }

    const editorBox = document.getElementById('rapor-sheet-editor');
    if (editorBox) {
        editorBox.innerHTML = loadRaporEditor();
    }
}

// === FUNGSI LOGIKA AKSI SISWA & NILAI ===

function saveWali(idx) {
    if (!db || !db.wali || !db.wali[idx]) return;
    if (currentUserRole === 'wali' && db.wali[idx].kelas !== currentWaliKelas) {
        alert("Anda tidak memiliki akses mengubah data wali kelas lain.");
        return;
    }

    db.wali[idx].nama = document.getElementById(`wali-nama-${idx}`)?.value.trim() || '';
    db.wali[idx].nip = document.getElementById(`wali-nip-${idx}`)?.value.trim() || '';
    
    const npsnAktif = db.sekolah.npsn || currentNpsn;
    db.wali[idx].username = `${npsnAktif}-${db.wali[idx].kelas}`;

    const passInput = document.getElementById(`wali-pass-${idx}`);
    if (passInput && passInput.value.trim() !== '') {
        db.wali[idx].pass = passInput.value.trim();
    }

    saveDB('wali');
    initWaliTable();
    alert(
        `Data Wali Kelas ${db.wali[idx].kelas} berhasil disimpan & disinkronkan!\n\n` +
        `Detail Login Wali Kelas:\n` +
        `• Username : ${db.wali[idx].username}\n` +
        `• Password : ${db.wali[idx].pass}`
    );
}

function setKelasFilter(val) {
    if (currentUserRole === 'wali') {
        selectedKelasFilter = currentWaliKelas;
        selectedAdmKelas = currentWaliKelas;
    } else {
        selectedKelasFilter = val;
        selectedAdmKelas = val;
    }
    const filtered = getActiveFilteredSiswa();
    currentSiswaUid = filtered.length > 0 ? filtered[0].uid : null;
    renderView();
}

// === MODAL TAMBAH / EDIT BIODATA SISWA (DIKUNCI PER UID & WALI KELAS) ===
function openSiswaModal(uidOrMode) {
    const modal = document.getElementById('siswa-modal');
    if (!modal) return;

    const selectKelas = document.getElementById('f-kelas');
    if (selectKelas) selectKelas.disabled = false;

    const isNew = uidOrMode === -1 || uidOrMode === '-1' || uidOrMode === 'NEW';

    if (isNew) {
        modal.classList.remove('hidden');
        document.getElementById('edit-siswa-index').value = 'NEW';
        document.getElementById('modal-siswa-title').innerText = currentUserRole === 'wali'
            ? `Tambah Peserta Didik Baru (Kelas ${currentWaliKelas})`
            : "Tambah Peserta Didik Baru";
        document.getElementById('form-full-siswa').reset();

        document.getElementById('f-nis').value = '-';
        document.getElementById('f-nisn').value = '-';

        if (selectKelas) {
            if (currentUserRole === 'wali') {
                selectKelas.value = currentWaliKelas;
                selectKelas.disabled = true;
            } else if (selectedAdmKelas !== 'SEMUA') {
                selectKelas.value = selectedAdmKelas;
            }
        }
    } else {
        const s = typeof uidOrMode === 'string'
            ? db.siswa.find(x => x.uid === uidOrMode)
            : db.siswa[uidOrMode];

        if (!s) {
            alert("Data siswa tidak ditemukan.");
            return;
        }
        if (currentUserRole === 'wali' && s.kelas !== currentWaliKelas) {
            alert(`Akses dikunci! Anda hanya dapat mengedit siswa Kelas ${currentWaliKelas}.`);
            return;
        }

        modal.classList.remove('hidden');
        document.getElementById('edit-siswa-index').value = s.uid;
        document.getElementById('modal-siswa-title').innerText = `Edit Data Peserta Didik (${s.nama})`;

        document.getElementById('f-nama').value = s.nama || '';
        if (selectKelas) selectKelas.value = s.kelas || 'I';
        document.getElementById('f-nis').value = formatDisplayId(s.nis);
        document.getElementById('f-nisn').value = formatDisplayId(s.nisn);
        document.getElementById('f-ttl').value = s.ttl || '';
        document.getElementById('f-jk').value = s.jk || 'Laki-Laki';
        document.getElementById('f-agama').value = s.agama || '';
        document.getElementById('f-statusKeluarga').value = s.statusKeluarga || 'Anak Kandung';
        document.getElementById('f-anakKe').value = s.anakKe || 1;
        document.getElementById('f-alamat').value = s.alamat || '';
        document.getElementById('f-telp').value = s.telp || '';
        document.getElementById('f-sekolahAsal').value = s.sekolahAsal || '';
        document.getElementById('f-diterimaKelas').value = s.diterimaKelas || 'I';
        document.getElementById('f-diterimaTanggal').value = s.diterimaTanggal || '';
        document.getElementById('f-ayah').value = s.ayah || '';
        document.getElementById('f-ibu').value = s.ibu || '';
        document.getElementById('f-alamatOrangTua').value = s.alamatOrangTua || '';
        document.getElementById('f-pekerjaanAyah').value = s.pekerjaanAyah || '';
        document.getElementById('f-pekerjaanIbu').value = s.pekerjaanIbu || '';
        document.getElementById('f-namaWali').value = s.namaWali || '-';
        document.getElementById('f-alamatWali').value = s.alamatWali || '-';
        document.getElementById('f-pekerjaanWali').value = s.pekerjaanWali || '-';

        if (currentUserRole === 'wali' && selectKelas) {
            selectKelas.disabled = true;
        }
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function closeSiswaModal() {
    document.getElementById('siswa-modal')?.classList.add('hidden');
}

function saveFullSiswa(e) {
    e.preventDefault();
    if (!db) return;
    if (!Array.isArray(db.siswa)) db.siswa = [];

    const editKey = document.getElementById('edit-siswa-index').value;
    const isNew = editKey === 'NEW' || editKey === '-1';

    const targetKelas = currentUserRole === 'wali' ? currentWaliKelas : document.getElementById('f-kelas').value;
    const rawNisn = document.getElementById('f-nisn').value.trim();
    const rawNis = document.getElementById('f-nis').value.trim();

    const newNisn = isBlankId(rawNisn) ? '-' : rawNisn;
    const newNis = isBlankId(rawNis) ? '-' : rawNis;

    if (!isBlankId(newNisn)) {
        const duplicateNisn = db.siswa.find(s => !isBlankId(s.nisn) && String(s.nisn).trim() === newNisn && (isNew || s.uid !== editKey));
        if (duplicateNisn) {
            alert(`NISN ${newNisn} sudah digunakan oleh siswa "${duplicateNisn.nama}" (Kelas ${duplicateNisn.kelas}). Jika belum memiliki NISN, isi dengan tanda (-).`);
            return;
        }
    }

    if (isNew) {
        const generatedUid = `SIS-${currentNpsn}-${targetKelas}-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
        const siswaObj = {
            uid: generatedUid,
            noUrut: db.siswa.length + 1,
            nama: document.getElementById('f-nama').value.trim(),
            kelas: targetKelas,
            nis: newNis,
            nisn: newNisn,
            ttl: document.getElementById('f-ttl').value.trim(),
            jk: document.getElementById('f-jk').value,
            agama: document.getElementById('f-agama').value.trim(),
            statusKeluarga: document.getElementById('f-statusKeluarga').value.trim(),
            anakKe: document.getElementById('f-anakKe').value,
            alamat: document.getElementById('f-alamat').value.trim(),
            telp: document.getElementById('f-telp').value.trim(),
            sekolahAsal: document.getElementById('f-sekolahAsal').value.trim(),
            diterimaKelas: document.getElementById('f-diterimaKelas').value.trim(),
            diterimaTanggal: document.getElementById('f-diterimaTanggal').value.trim(),
            ayah: document.getElementById('f-ayah').value.trim(),
            ibu: document.getElementById('f-ibu').value.trim(),
            alamatOrangTua: document.getElementById('f-alamatOrangTua').value.trim(),
            pekerjaanAyah: document.getElementById('f-pekerjaanAyah').value.trim(),
            pekerjaanIbu: document.getElementById('f-pekerjaanIbu').value.trim(),
            namaWali: document.getElementById('f-namaWali').value.trim(),
            alamatWali: document.getElementById('f-alamatWali').value.trim(),
            pekerjaanWali: document.getElementById('f-pekerjaanWali').value.trim()
        };
        db.siswa.push(siswaObj);
        currentSiswaUid = generatedUid;
    } else {
        const targetIdx = db.siswa.findIndex(s => s.uid === editKey);
        if (targetIdx === -1) {
            alert("Data siswa tidak ditemukan di database!");
            return;
        }
        if (currentUserRole === 'wali' && db.siswa[targetIdx].kelas !== currentWaliKelas) {
            alert(`Akses ditolak! Anda tidak dapat mengubah data siswa Kelas ${db.siswa[targetIdx].kelas}.`);
            return;
        }

        const oldSiswa = { ...db.siswa[targetIdx] };
        const oldRelKey = getSiswaRelationKey(oldSiswa);

        db.siswa[targetIdx] = {
            ...oldSiswa,
            uid: editKey,
            nama: document.getElementById('f-nama').value.trim(),
            kelas: targetKelas,
            nis: newNis,
            nisn: newNisn,
            ttl: document.getElementById('f-ttl').value.trim(),
            jk: document.getElementById('f-jk').value,
            agama: document.getElementById('f-agama').value.trim(),
            statusKeluarga: document.getElementById('f-statusKeluarga').value.trim(),
            anakKe: document.getElementById('f-anakKe').value,
            alamat: document.getElementById('f-alamat').value.trim(),
            telp: document.getElementById('f-telp').value.trim(),
            sekolahAsal: document.getElementById('f-sekolahAsal').value.trim(),
            diterimaKelas: document.getElementById('f-diterimaKelas').value.trim(),
            diterimaTanggal: document.getElementById('f-diterimaTanggal').value.trim(),
            ayah: document.getElementById('f-ayah').value.trim(),
            ibu: document.getElementById('f-ibu').value.trim(),
            alamatOrangTua: document.getElementById('f-alamatOrangTua').value.trim(),
            pekerjaanAyah: document.getElementById('f-pekerjaanAyah').value.trim(),
            pekerjaanIbu: document.getElementById('f-pekerjaanIbu').value.trim(),
            namaWali: document.getElementById('f-namaWali').value.trim(),
            alamatWali: document.getElementById('f-alamatWali').value.trim(),
            pekerjaanWali: document.getElementById('f-pekerjaanWali').value.trim()
        };

        const updatedSiswa = db.siswa[targetIdx];
        const newRelKey = getSiswaRelationKey(updatedSiswa);

        if (Array.isArray(db.nilai)) {
            const nilaiRef = db.nilai.find(n => isNilaiMatchSiswa(n, oldSiswa));
            if (nilaiRef) {
                nilaiRef.siswaUid = editKey;
                nilaiRef.nisn = newRelKey;
            }
        }

        if (oldRelKey !== newRelKey && db.absensiBulanan) {
            Object.keys(db.absensiBulanan).forEach(bln => {
                if (db.absensiBulanan[bln]?.[oldRelKey]) {
                    db.absensiBulanan[bln][newRelKey] = db.absensiBulanan[bln][oldRelKey];
                    delete db.absensiBulanan[bln][oldRelKey];
                }
            });
        }

        currentSiswaUid = editKey;
    }

    saveDB('siswa');
    closeSiswaModal();
    renderView();
}

function deleteSiswa(uidOrIdx) {
    const idx = typeof uidOrIdx === 'string'
        ? db.siswa.findIndex(s => s.uid === uidOrIdx)
        : uidOrIdx;

    if (idx === -1 || !db.siswa[idx]) return;
    if (currentUserRole === 'wali' && db.siswa[idx].kelas !== currentWaliKelas) {
        alert(`Anda tidak dapat menghapus siswa Kelas ${db.siswa[idx].kelas}.`);
        return;
    }
    if (confirm(`Hapus permanen data siswa "${db.siswa[idx].nama}" (Kelas ${db.siswa[idx].kelas})?`)) {
        const targetSiswa = db.siswa[idx];
        const relKey = getSiswaRelationKey(targetSiswa);
        db.siswa.splice(idx, 1);
        if (Array.isArray(db.nilai)) {
            db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, targetSiswa));
        }
        if (db.absensiBulanan && relKey) {
            Object.keys(db.absensiBulanan).forEach(bln => {
                if (db.absensiBulanan[bln]?.[relKey]) {
                    delete db.absensiBulanan[bln][relKey];
                }
            });
        }
        getSelectedSiswa();
        saveDB('siswa');
        renderView();
    }
}

function changeSiswaIndex(uidVal) {
    if (uidVal) {
        currentSiswaUid = uidVal;
    }
    renderView();
}

function getNilaiDetails(nilaiVal) {
    if (nilaiVal === '' || nilaiVal === null || isNaN(nilaiVal)) {
        return { predikat: '-', capaian: '-', rekomendasi: '-' };
    }

    const val = parseFloat(nilaiVal);
    let predikat = '';
    let capaian = '';
    let rekomendasi = '';

    if (val === 100) predikat = 'A+';
    else if (val >= 93) predikat = 'A';
    else if (val >= 80) predikat = 'B';
    else if (val >= 70) predikat = 'C';
    else if (val >= 60) predikat = 'D';
    else predikat = 'E';

    if (predikat === 'A+' || predikat === 'A') {
        capaian = 'Menunjukkan penguasaan kompetensi yang sangat baik dan sempurna dalam memahami materi.';
        rekomendasi = 'Luar biasa! Pertahankan prestasi gemilang ini dan terus kembangkan potensi diri.';
    } else if (predikat === 'B') {
        capaian = 'Menunjukkan penguasaan kompetensi yang baik dalam memahami materi pembelajaran.';
        rekomendasi = 'Tingkat pemahaman materi baik, disarankan mempertahankan dan meningkatkan prestasimu.';
    } else if (predikat === 'C' || predikat === 'D') {
        capaian = 'Menunjukkan penguasaan kompetensi yang cukup namun membutuhkan latihan ekstra.';
        rekomendasi = 'Tingkat pemahaman materi Cukup/Kurang baik, disarankan bimbingan ekstra untuk meningkatkan lagi prestasimu.';
    } else {
        capaian = 'Belum mencapai ketuntasan kompetensi minimal yang diharapkan.';
        rekomendasi = 'Sangat memerlukan bimbingan ekstra dari guru dan perhatian serta pendampingan penuh di rumah.';
    }

    return { predikat, capaian, rekomendasi };
}

// === HELPER PREDIKAT & REDAKSI KETERANGAN RATA-RATA KESELURUHAN MAPEL ===
function getOverallPredikatDetails(avgNum) {
    if (avgNum === '' || avgNum === null || isNaN(avgNum)) {
        return { predikat: '-', label: '-', keterangan: '-' };
    }
    const val = parseFloat(avgNum);

    if (val >= 90) {
        return {
            predikat: 'A',
            label: 'A (Sangat Baik)',
            keterangan: 'Ananda menunjukkan penguasaan kompetensi yang sangat baik secara menyeluruh pada seluruh mata pelajaran. Ananda konsisten melampaui kriteria ketercapaian tujuan pembelajaran, aktif dalam proses belajar, serta mampu menerapkan pemahaman konsep dengan sangat optimal. Pertahankan prestasi gemilang ini dan terus kembangkan potensi diri di masa mendatang.'
        };
    } else if (val >= 80) {
        return {
            predikat: 'B',
            label: 'B (Baik)',
            keterangan: 'Ananda menunjukkan penguasaan kompetensi yang baik pada sebagian besar mata pelajaran. Ananda telah memenuhi kriteria ketercapaian tujuan pembelajaran dengan stabil dan mampu mengikuti kegiatan belajar secara positif. Terus tingkatkan ketelitian dan motivasi belajar agar dapat meraih hasil yang lebih maksimal.'
        };
    } else if (val >= 71) {
        return {
            predikat: 'C',
            label: 'C (Cukup)',
            keterangan: 'Ananda menunjukkan penguasaan kompetensi yang cukup pada keseluruhan mata pelajaran. Ananda telah mencapai batas minimal ketercapaian tujuan pembelajaran, namun masih memerlukan peningkatan konsistensi dan pemahaman materi pada beberapa mata pelajaran tertentu. Diharapkan lebih aktif bertanya dan memperbanyak latihan mandiri.'
        };
    } else if (val >= 50) {
        return {
            predikat: 'D',
            label: 'D (Kurang)',
            keterangan: 'Ananda menunjukkan penguasaan kompetensi yang masih kurang pada sebagian besar mata pelajaran dan belum mencapai kriteria ketercapaian tujuan pembelajaran secara optimal. Ananda memerlukan bimbingan intensif, pendampingan belajar secara berkala, serta evaluasi kebiasaan belajar bersama orang tua dan guru.'
        };
    } else {
        return {
            predikat: 'E',
            label: 'E (Sangat Kurang)',
            keterangan: 'Ananda menunjukkan penguasaan kompetensi yang sangat kurang pada hampir seluruh mata pelajaran dan belum memenuhi kriteria minimal ketuntasan belajar. Diperlukan perhatian khusus, pendampingan belajar secara intensif dari pihak sekolah dan orang tua, serta program remedial terstruktur untuk mengejar ketertinggalan materi.'
        };
    }
}

// === HELPER RATA-RATA KESELURUHAN MAPEL & PREDIKAT ===
function getOverallRaporSummary(siswa, nilaiObj) {
    if (!siswa || !nilaiObj || !nilaiObj.mapel) {
        return { total: 0, count: 0, rataRata: '-', predikat: '-', label: '-', keterangan: '-' };
    }
    const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(siswa.kelas);
    const listKolomA = isKelasTinggi ? MAPEL_KOLOM_A : MAPEL_KOLOM_A.filter(m => m !== 'IPAS');
    const allTargetMapel = [...listKolomA, ...MAPEL_KOLOM_B];

    let total = 0;
    let count = 0;

    allTargetMapel.forEach(m => {
        const val = nilaiObj.mapel[m]?.nilai;
        if (val !== '' && val !== null && val !== undefined && !isNaN(val)) {
            total += parseFloat(val);
            count++;
        }
    });

    if (count === 0) {
        return { total: 0, count: 0, rataRata: '-', predikat: '-', label: '-', keterangan: '-' };
    }

    const avgNum = total / count;
    const avgStr = avgNum.toFixed(2);
    const overallDet = getOverallPredikatDetails(avgNum);

    return {
        total,
        count,
        rataRata: avgStr,
        predikat: overallDet.predikat,
        label: overallDet.label,
        keterangan: overallDet.keterangan
    };
}

// === KALKULATOR RATA-RATA OTOMATIS MAPEL (3x UH + UTS + UAS) ===
function updateRowCalc(mapelKey) {
    const parseVal = (id) => {
        const el = document.getElementById(id);
        if (!el || el.value === '' || isNaN(el.value)) return null;
        return parseFloat(el.value);
    };

    const uh1 = parseVal(`input-uh1-${mapelKey}`);
    const uh2 = parseVal(`input-uh2-${mapelKey}`);
    const uh3 = parseVal(`input-uh3-${mapelKey}`);
    const uts = parseVal(`input-uts-${mapelKey}`);
    const uas = parseVal(`input-uas-${mapelKey}`);

    const validValues = [uh1, uh2, uh3, uts, uas].filter(v => v !== null);

    let avgStr = '-';
    if (validValues.length > 0) {
        const sum = validValues.reduce((a, b) => a + b, 0);
        const avg = Math.round(sum / validValues.length);
        avgStr = avg;
    }

    const avgEl = document.getElementById(`input-nilai-${mapelKey}`);
    if (avgEl) {
        avgEl.value = avgStr === '-' ? '' : avgStr;
    }

    const details = getNilaiDetails(avgStr === '-' ? '' : avgStr);
    const predEl = document.getElementById(`predikat-${mapelKey}`);
    const capEl = document.getElementById(`capaian-${mapelKey}`);
    const rekEl = document.getElementById(`rekomendasi-${mapelKey}`);

    if (predEl) predEl.innerText = details.predikat;
    if (capEl) capEl.innerText = details.capaian;
    if (rekEl) rekEl.innerText = details.rekomendasi;

    const siswa = getSelectedSiswa();
    if (siswa) {
        const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(siswa.kelas);
        const listKolomA = isKelasTinggi ? MAPEL_KOLOM_A : MAPEL_KOLOM_A.filter(m => m !== 'IPAS');
        const allTarget = [...listKolomA, ...MAPEL_KOLOM_B];
        let tot = 0, cnt = 0;
        allTarget.forEach(m => {
            const el = document.getElementById(`input-nilai-${m}`);
            if (el && el.value !== '' && !isNaN(el.value)) {
                tot += parseFloat(el.value);
                cnt++;
            }
        });
        const elAvgAll = document.getElementById('editor-rata-keseluruhan');
        const elPredAll = document.getElementById('editor-predikat-keseluruhan');
        const elKetAll = document.getElementById('editor-ket-keseluruhan');
        if (elAvgAll && elPredAll) {
            if (cnt > 0) {
                const avgNum = tot / cnt;
                const det = getOverallPredikatDetails(avgNum);
                elAvgAll.innerText = avgNum.toFixed(2);
                elPredAll.innerText = det.label;
                if (elKetAll) elKetAll.innerText = det.keterangan;
            } else {
                elAvgAll.innerText = '-';
                elPredAll.innerText = '-';
                if (elKetAll) elKetAll.innerText = '-';
            }
        }
    }
}

function loadRaporEditor() {
    const siswa = getSelectedSiswa();
    if (!siswa) return `<p class="text-slate-400 p-4 text-center">Data siswa tidak ditemukan untuk kelas ini.</p>`;

    const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(siswa.kelas);
    if (!Array.isArray(db.nilai)) db.nilai = [];
    let nilaiData = db.nilai.find(n => isNilaiMatchSiswa(n, siswa));
    const relKey = getSiswaRelationKey(siswa);

    if (!nilaiData) {
        nilaiData = { 
            nisn: relKey,
            siswaUid: siswa.uid,
            mapel: {},
            ekstra: [
                { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
                { nama: 'UKS / Dokter Cilik', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan yang baik' },
                { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
            ],
            absensi: { sakit: '0', izin: '0', alpa: '0' },
            catatan: 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.',
            keputusan: 'Naik Kelas'
        };
        MAPEL_KOLOM_A.forEach(m => { nilaiData.mapel[m] = { kkm: 70, uh1: '', uh2: '', uh3: '', uts: '', uas: '', nilai: '' }; });
        MAPEL_KOLOM_B.forEach(m => { nilaiData.mapel[m] = { kkm: 70, uh1: '', uh2: '', uh3: '', uts: '', uas: '', nilai: '' }; });
        db.nilai.push(nilaiData);
        saveDB('nilai');
    } else if (!nilaiData.siswaUid) {
        nilaiData.siswaUid = siswa.uid;
    }

    if (!Array.isArray(nilaiData.ekstra)) {
        nilaiData.ekstra = [
            { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
            { nama: 'UKS / Dokter Cilik', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan yang baik' },
            { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
        ];
    }
    if (!nilaiData.absensi) nilaiData.absensi = { sakit: '0', izin: '0', alpa: '0' };
    if (!nilaiData.catatan) nilaiData.catatan = 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.';
    if (!nilaiData.keputusan) nilaiData.keputusan = 'Naik Kelas';

    const rank = getSiswaRank(siswa);
    const overall = getOverallRaporSummary(siswa, nilaiData);
    const isGenap = db.sekolah.semester.includes('2') || db.sekolah.semester.toLowerCase().includes('genap');

    const listKolomA = isKelasTinggi ? MAPEL_KOLOM_A : MAPEL_KOLOM_A.filter(m => m !== 'IPAS');

    const btnCetakRapor = currentUserRole === 'admin'
        ? `<button type="button" onclick="printRaporF4()" class="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak Rapor (F4)
           </button>`
        : `<span class="px-3 py-1.5 bg-slate-800 text-slate-400 text-xs rounded-lg border border-slate-700">Pencetakan oleh Admin Sekolah</span>`;

    const renderTableMapel = (listMapelKey) => listMapelKey.map((m, idx) => {
        const item = (nilaiData.mapel && nilaiData.mapel[m]) ? nilaiData.mapel[m] : { kkm: 70, uh1: '', uh2: '', uh3: '', uts: '', uas: '', nilai: '' };
        const details = getNilaiDetails(item.nilai);
        return `
            <tr>
                <td class="p-2 border border-slate-800 text-center font-bold text-slate-400">${idx + 1}</td>
                <td class="p-2 border border-slate-800 font-semibold text-white">${m}</td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uh1-${m}" value="${item.uh1 ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-slate-200">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uh2-${m}" value="${item.uh2 ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-slate-200">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uh3-${m}" value="${item.uh3 ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-slate-200">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uts-${m}" value="${item.uts ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-blue-300 font-semibold">
                </td>
                <td class="p-1 border border-slate-800 text-center">
                    <input type="number" id="input-uas-${m}" value="${item.uas ?? ''}" oninput="updateRowCalc('${m}')" min="0" max="100" placeholder="0" class="w-11 text-center py-1 rounded bg-slate-900 border border-slate-700 text-indigo-300 font-semibold">
                </td>
                <td class="p-2 border border-slate-800 text-center bg-slate-900/60">
                    <input type="number" id="input-nilai-${m}" value="${item.nilai ?? ''}" readonly class="w-12 text-center py-1 rounded bg-slate-950 border border-amber-500/50 text-amber-300 font-black cursor-not-allowed">
                </td>
                <td class="p-2 border border-slate-800 text-center font-bold text-blue-400" id="predikat-${m}">${details.predikat}</td>
                <td class="p-2 border border-slate-800 text-slate-300 text-[11px]" id="capaian-${m}">${details.capaian}</td>
                <td class="p-2 border border-slate-800 text-slate-400 text-[11px]" id="rekomendasi-${m}">${details.rekomendasi}</td>
            </tr>
        `;
    }).join('');

    return `
        <div class="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div class="flex items-center gap-3">
                <span class="text-xs text-slate-300 font-bold">Aksi Rapor: ${siswa.nama}</span>
                <span class="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-black flex items-center gap-1.5">
                    <i data-lucide="trophy" class="w-3.5 h-3.5"></i> Peringkat Kelas: ${rank}
                </span>
            </div>
            <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="saveRaporNilai()" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                    <i data-lucide="save" class="w-3.5 h-3.5"></i> Simpan
                </button>
                <button type="button" onclick="focusEditNilai()" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                    <i data-lucide="edit-2" class="w-3.5 h-3.5"></i> Edit
                </button>
                <button type="button" onclick="deleteRaporNilai()" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg flex items-center gap-1.5">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Hapus
                </button>
                ${btnCetakRapor}
            </div>
        </div>

        <div class="p-4 bg-slate-900/90 rounded-xl border border-slate-800 text-xs">
            <div class="flex items-center gap-4">
                <img src="${db.sekolah.logoUrl}" class="h-16 w-auto object-contain">
                <div>
                    <p class="font-bold text-white text-sm uppercase">${db.sekolah.pemerintahYayasan}</p>
                    <p class="font-black text-blue-400 text-lg uppercase">${db.sekolah.namaSekolah}</p>
                    <p class="text-slate-400">${db.sekolah.alamat} | ${db.sekolah.kodePosTelp}</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-slate-900/40 p-3 rounded-xl border border-slate-800">
            <div><span class="text-slate-400">Nama Siswa:</span> <p class="font-bold text-white">${siswa.nama}</p></div>
            <div><span class="text-slate-400">NIS / NISN:</span> <p class="font-bold text-white">${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}</p></div>
            <div><span class="text-slate-400">Kelas / Sem:</span> <p class="font-bold text-white">Kelas ${siswa.kelas} / ${db.sekolah.semester}</p></div>
            <div><span class="text-slate-400">Tahun Ajaran:</span> <p class="font-bold text-white">${db.sekolah.tahunAjaran}</p></div>
        </div>

        <div class="space-y-4">
            <h3 class="text-sm font-bold text-blue-400 border-b border-slate-700 pb-1">PENILAIAN AKADEMIK &amp; EKSTRAKURIKULER</h3>
            
            <div class="overflow-x-auto">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kolom A : Mata Pelajaran Utama</p>
                <table class="w-full text-left text-xs text-slate-300 border-collapse">
                    <thead class="bg-slate-900 text-slate-400 uppercase text-[10px]">
                        <tr>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">No</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Mata Pelajaran</th>
                            <th class="p-1 border border-slate-700 text-center" colspan="3">Ulangan Harian</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UTS (MID)</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UAS</th>
                            <th class="p-2 border border-slate-700 text-center text-amber-400 font-black" rowspan="2">Rata2 (Rapor)</th>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">Predikat</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Capaian Kompetensi</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Rekomendasi Deskripsi</th>
                        </tr>
                        <tr>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 1</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 2</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 3</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800">
                        ${renderTableMapel(listKolomA)}
                    </tbody>
                </table>
            </div>

            <div class="overflow-x-auto pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kolom B : Muatan Lokal &amp; Seni</p>
                <table class="w-full text-left text-xs text-slate-300 border-collapse">
                    <thead class="bg-slate-900 text-slate-400 uppercase text-[10px]">
                        <tr>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">No</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Mata Pelajaran</th>
                            <th class="p-1 border border-slate-700 text-center" colspan="3">Ulangan Harian</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UTS (MID)</th>
                            <th class="p-1 border border-slate-700 text-center" rowspan="2">UAS</th>
                            <th class="p-2 border border-slate-700 text-center text-amber-400 font-black" rowspan="2">Rata2 (Rapor)</th>
                            <th class="p-2 border border-slate-700 text-center" rowspan="2">Predikat</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Capaian Kompetensi</th>
                            <th class="p-2 border border-slate-700" rowspan="2">Rekomendasi Deskripsi</th>
                        </tr>
                        <tr>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 1</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 2</th>
                            <th class="p-1 border border-slate-700 text-center w-11">UH 3</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800">
                        ${renderTableMapel(MAPEL_KOLOM_B)}
                    </tbody>
                </table>
            </div>

            <div class="p-4 bg-blue-950/40 border border-blue-500/30 rounded-xl space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-4 border-b border-blue-500/20 pb-2.5">
                    <div class="text-xs font-bold text-slate-200 uppercase">
                        Nilai Rata-Rata Keseluruhan Mata Pelajaran (Kolom A + Kolom B)
                    </div>
                    <div class="flex items-center gap-4">
                        <div class="text-xs text-slate-300">
                            Rata-Rata: <span id="editor-rata-keseluruhan" class="ml-1 px-2.5 py-1 bg-slate-900 border border-amber-500/40 rounded text-amber-300 font-black text-sm">${overall.rataRata}</span>
                        </div>
                        <div class="text-xs text-slate-300">
                            Predikat: <span id="editor-predikat-keseluruhan" class="ml-1 px-2.5 py-1 bg-slate-900 border border-blue-500/40 rounded text-blue-400 font-black text-sm">${overall.label}</span>
                        </div>
                    </div>
                </div>
                <div class="text-xs text-slate-300 leading-relaxed">
                    <span class="font-bold text-blue-300">Keterangan Capaian Keseluruhan: </span>
                    <span id="editor-ket-keseluruhan">${overall.keterangan}</span>
                </div>
            </div>

            <div class="pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kolom C : Ekstrakurikuler</p>
                <table class="w-full text-left text-xs text-slate-300 border-collapse">
                    <thead class="bg-slate-900 text-slate-400 uppercase">
                        <tr>
                            <th class="p-2 border border-slate-700 w-10 text-center">No</th>
                            <th class="p-2 border border-slate-700 w-48">Kegiatan Ekstrakurikuler</th>
                            <th class="p-2 border border-slate-700 w-24 text-center">Predikat</th>
                            <th class="p-2 border border-slate-700">Keterangan / Catatan Kegiatan</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800">
                        ${nilaiData.ekstra.map((e, idx) => `
                            <tr>
                                <td class="p-2 border border-slate-800 text-center">${idx + 1}</td>
                                <td class="p-2 border border-slate-800 font-medium text-white">
                                    <input type="text" id="ekstra-nama-${idx}" value="${e.nama}" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs">
                                </td>
                                <td class="p-2 border border-slate-800 text-center">
                                    <select id="ekstra-predikat-${idx}" class="px-2 py-1 bg-slate-900 border border-slate-700 rounded font-bold text-blue-400 text-xs">
                                        <option value="A" ${e.predikat === 'A' ? 'selected' : ''}>A (Sangat Baik)</option>
                                        <option value="B" ${e.predikat === 'B' ? 'selected' : ''}>B (Baik)</option>
                                        <option value="C" ${e.predikat === 'C' ? 'selected' : ''}>C (Cukup)</option>
                                        <option value="D" ${e.predikat === 'D' ? 'selected' : ''}>D (Kurang)</option>
                                    </select>
                                </td>
                                <td class="p-2 border border-slate-800">
                                    <input type="text" id="ekstra-ket-${idx}" value="${e.ket}" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-300">
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>

            <div class="pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kolom D : Ketidakhadiran (Absensi)</p>
                <div class="grid grid-cols-3 gap-4 max-w-md bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <div>
                        <label class="block text-slate-400 mb-1">Sakit (Hari)</label>
                        <input type="number" id="abs-sakit" value="${nilaiData.absensi.sakit}" min="0" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-white font-bold">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Izin (Hari)</label>
                        <input type="number" id="abs-izin" value="${nilaiData.absensi.izin}" min="0" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-white font-bold">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Tanpa Keterangan</label>
                        <input type="number" id="abs-alpa" value="${nilaiData.absensi.alpa}" min="0" class="w-full px-2 py-1 bg-slate-900 border border-slate-700 rounded text-center text-white font-bold">
                    </div>
                </div>
            </div>

            <div class="pt-2">
                <p class="text-xs font-bold text-slate-200 mb-2 uppercase">Kolom E : Catatan Wali Kelas / Guru</p>
                <textarea id="catatan-guru" rows="3" class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs leading-relaxed focus:outline-none focus:border-blue-500">${nilaiData.catatan}</textarea>
            </div>

            ${isGenap ? `
                <div class="pt-2">
                    <p class="text-xs font-bold text-amber-400 mb-2 uppercase">Keputusan Akhir Tahun Ajaran</p>
                    <div class="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center gap-4">
                        <span class="text-xs font-semibold text-slate-200">Berdasarkan pencapaian seluruh kompetensi, peserta didik dinyatakan:</span>
                        <select id="keputusan-sekolah" class="px-4 py-2 bg-slate-900 border border-amber-500 rounded-xl text-amber-300 font-extrabold text-xs">
                            <option value="Naik Kelas" ${nilaiData.keputusan === 'Naik Kelas' ? 'selected' : ''}>NAIK KELAS</option>
                            <option value="Tinggal Kelas" ${nilaiData.keputusan === 'Tinggal Kelas' ? 'selected' : ''}>TINGGAL KELAS</option>
                            <option value="Lulus" ${nilaiData.keputusan === 'Lulus' ? 'selected' : ''}>LULUS (Khusus Kelas VI)</option>
                        </select>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function focusEditNilai() {
    const firstInput = document.getElementById(`input-uh1-${MAPEL_KOLOM_A[0]}`);
    if (firstInput) {
        firstInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInput.focus();
        firstInput.select();
    }
}

function saveRaporNilai() {
    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Pilih peserta didik terlebih dahulu!");
        return;
    }
    if (currentUserRole === 'wali' && siswa.kelas !== currentWaliKelas) {
        alert(`Akses dikunci! Anda hanya dapat menyimpan nilai siswa Kelas ${currentWaliKelas}.`);
        return;
    }

    if (!Array.isArray(db.nilai)) db.nilai = [];
    let nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, siswa));
    if (!nilaiObj) {
        nilaiObj = {
            nisn: getSiswaRelationKey(siswa),
            siswaUid: siswa.uid,
            mapel: {},
            ekstra: [],
            absensi: {},
            catatan: '',
            keputusan: 'Naik Kelas'
        };
        db.nilai.push(nilaiObj);
    } else {
        nilaiObj.siswaUid = siswa.uid;
        nilaiObj.nisn = getSiswaRelationKey(siswa);
    }

    if (!nilaiObj.mapel) nilaiObj.mapel = {};

    const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(siswa.kelas);
    const listKolomA = isKelasTinggi ? MAPEL_KOLOM_A : MAPEL_KOLOM_A.filter(m => m !== 'IPAS');
    const targetMapel = [...listKolomA, ...MAPEL_KOLOM_B];

    targetMapel.forEach(m => {
        updateRowCalc(m);
        const parseVal = (id) => {
            const el = document.getElementById(id);
            if (!el || el.value === '' || isNaN(el.value)) return '';
            return parseFloat(el.value);
        };

        const uh1 = parseVal(`input-uh1-${m}`);
        const uh2 = parseVal(`input-uh2-${m}`);
        const uh3 = parseVal(`input-uh3-${m}`);
        const uts = parseVal(`input-uts-${m}`);
        const uas = parseVal(`input-uas-${m}`);

        const avgEl = document.getElementById(`input-nilai-${m}`);
        const avgVal = (avgEl && avgEl.value !== '') ? parseFloat(avgEl.value) : '';

        nilaiObj.mapel[m] = {
            kkm: 70,
            uh1: uh1,
            uh2: uh2,
            uh3: uh3,
            uts: uts,
            uas: uas,
            nilai: avgVal
        };
    });

    nilaiObj.ekstra = [0, 1, 2].map(idx => ({
        nama: document.getElementById(`ekstra-nama-${idx}`)?.value || '',
        predikat: document.getElementById(`ekstra-predikat-${idx}`)?.value || 'A',
        ket: document.getElementById(`ekstra-ket-${idx}`)?.value || ''
    }));

    nilaiObj.absensi = {
        sakit: document.getElementById('abs-sakit')?.value || '0',
        izin: document.getElementById('abs-izin')?.value || '0',
        alpa: document.getElementById('abs-alpa')?.value || '0'
    };

    nilaiObj.catatan = document.getElementById('catatan-guru')?.value || '';
    const kepEl = document.getElementById('keputusan-sekolah');
    if (kepEl) nilaiObj.keputusan = kepEl.value;

    saveDB('nilai');
    alert(`Nilai Rapor siswa ${siswa.nama} berhasil disimpan!`);
    renderView();
}

function resetRaporNilai() {
    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Pilih peserta didik terlebih dahulu!");
        return;
    }

    if (confirm(`Reset seluruh data nilai untuk ${siswa.nama}?`)) {
        if (!Array.isArray(db.nilai)) db.nilai = [];
        db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, siswa));
        saveDB('nilai');
        alert(`Data nilai ${siswa.nama} berhasil di-reset!`);
        renderView();
    }
}

function deleteRaporNilai() {
    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Pilih peserta didik terlebih dahulu!");
        return;
    }

    if (confirm(`Hapus permanen data nilai rapor milik ${siswa.nama}?`)) {
        if (!Array.isArray(db.nilai)) db.nilai = [];
        db.nilai = db.nilai.filter(n => !isNilaiMatchSiswa(n, siswa));
        saveDB('nilai');
        alert(`Data nilai rapor ${siswa.nama} berhasil dihapus!`);
        renderView();
    }
}

function printRaporF4() {
    if (currentUserRole === 'wali') {
        alert("Pencetakan Rapor dialokasikan khusus untuk Akun Admin Sekolah.");
        return;
    }

    const siswa = getSelectedSiswa();
    if (!siswa) {
        alert("Data siswa tidak ditemukan.");
        return;
    }

    const wali = db.wali.find(w => w.kelas === siswa.kelas) || { nama: '................', nip: '................' };
    const namaOrtuWali = getNamaOrtuWaliRapor(siswa);
    const ttdOrtuWaliHTML = namaOrtuWali
        ? `<strong><u>${namaOrtuWali}</u></strong>`
        : `<strong>( ..................................... )</strong>`;

    const nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, siswa)) || { mapel: {}, ekstra: [], absensi: {}, catatan: '', keputusan: 'Naik Kelas' };
    const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(siswa.kelas);
    const isGenap = db.sekolah.semester.includes('2') || db.sekolah.semester.toLowerCase().includes('genap');
    const listKolomA = isKelasTinggi ? MAPEL_KOLOM_A : MAPEL_KOLOM_A.filter(m => m !== 'IPAS');
    const overall = getOverallRaporSummary(siswa, nilaiObj);

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    printWin.document.write(`
        <html>
        <head>
            <title>Rapor ${siswa.nama} - Kelas ${siswa.kelas}</title>
            <style>
                @page { size: 215mm 330mm; margin: 10mm 14mm; }
                html, body { width: 100%; margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: 'Times New Roman', Times, serif; font-size: 10.5pt; line-height: 1.28; color: #000; }
                .kop-table { width: 100%; border-bottom: 2.5px solid #000; padding-bottom: 6px; margin-bottom: 9px; }
                .bio-table { width: 100%; margin-bottom: 9px; font-size: 10.5pt; border-collapse: collapse; }
                .bio-table td { padding: 2px 4px; vertical-align: top; }
                table.data-table { width: 100%; border-collapse: collapse; margin-bottom: 9px; }
                table.data-table th {
                    border: 1px solid #000;
                    padding: 4.5px 6px;
                    font-size: 10pt;
                    background-color: #f2f2f2;
                    text-align: center;
                    font-weight: bold;
                }
                table.data-table td {
                    border: 1px solid #000;
                    padding: 4.5px 6px;
                    font-size: 9.8pt;
                    line-height: 1.26;
                    vertical-align: middle;
                }
                .title-sec { font-weight: bold; font-size: 10.5pt; margin-top: 8px; margin-bottom: 4px; text-transform: uppercase; }
                .page-two { page-break-before: always; padding-top: 2mm; }
                .box-catatan { border: 1px solid #000; padding: 10px 12px; min-height: 85px; font-size: 10.5pt; line-height: 1.45; margin-bottom: 12px; }
                .ttd-grid { width: 100%; margin-top: 24px; text-align: center; font-size: 11pt; line-height: 1.4; page-break-inside: avoid; }
                .ttd-grid td { vertical-align: top; }
            </style>
        </head>
        <body onload="window.print()">
            <table class="kop-table">
                <tr>
                    <td width="14%" style="text-align: center; vertical-align: middle;">
                        <img src="${db.sekolah.logoUrl}" style="height: 62px; width: auto;" onerror="this.style.display='none'">
                    </td>
                    <td style="text-align: center; vertical-align: middle;">
                        <div style="font-size: 11.5pt; font-weight: bold; text-transform: uppercase;">${db.sekolah.pemerintahYayasan}</div>
                        <div style="font-size: 15.5pt; font-weight: bold; text-transform: uppercase; margin: 1.5px 0;">${db.sekolah.namaSekolah}</div>
                        <div style="font-size: 9.5pt;">${db.sekolah.alamat} | Kode Pos: ${db.sekolah.kodePosTelp}</div>
                    </td>
                    <td width="14%"></td>
                </tr>
            </table>

            <div style="text-align: center; font-weight: bold; font-size: 12pt; text-transform: uppercase; margin-bottom: 9px;">
                LAPORAN HASIL PENCAPAIAN KOMPETENSI PESERTA DIDIK
            </div>

            <table class="bio-table">
                <tr>
                    <td width="20%">Nama Peserta Didik</td><td width="2%">:</td><td width="40%" style="font-weight:bold; text-transform: uppercase;">${siswa.nama}</td>
                    <td width="15%">Kelas</td><td width="2%">:</td><td width="21%">Kelas ${siswa.kelas}</td>
                </tr>
                <tr>
                    <td>NIS / NISN</td><td>:</td><td>${formatDisplayId(siswa.nis)} / ${formatDisplayId(siswa.nisn)}</td>
                    <td>Semester</td><td>:</td><td>${db.sekolah.semester}</td>
                </tr>
                <tr>
                    <td>Nama Sekolah</td><td>:</td><td>${db.sekolah.namaSekolah}</td>
                    <td>Tahun Ajaran</td><td>:</td><td>${db.sekolah.tahunAjaran}</td>
                </tr>
            </table>

            <div class="title-sec">A. MATA PELAJARAN UTAMA</div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th width="5%">No</th>
                        <th width="25%">Mata Pelajaran</th>
                        <th width="7%">Nilai</th>
                        <th width="7%">Predik</th>
                        <th>Capaian Kompetensi &amp; Rekomendasi Deskripsi</th>
                    </tr>
                </thead>
                <tbody>
                    ${listKolomA.map((m, i) => {
                        const valObj = (nilaiObj.mapel && nilaiObj.mapel[m]) ? nilaiObj.mapel[m] : { nilai: '' };
                        const d = getNilaiDetails(valObj.nilai);
                        return `
                            <tr>
                                <td style="text-align:center;">${i + 1}</td>
                                <td>${m}</td>
                                <td style="text-align:center; font-weight:bold;">${valObj.nilai !== undefined && valObj.nilai !== '' ? valObj.nilai : '-'}</td>
                                <td style="text-align:center; font-weight:bold;">${d.predikat}</td>
                                <td><strong>${d.capaian}</strong><br>${d.rekomendasi}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>

            <div class="title-sec">B. MUATAN LOKAL &amp; SENI</div>
            <table class="data-table">
                <thead>
                    <tr>
                        <th width="5%">No</th>
                        <th width="25%">Mata Pelajaran</th>
                        <th width="7%">Nilai</th>
                        <th width="7%">Predik</th>
                        <th>Capaian Kompetensi &amp; Rekomendasi Deskripsi</th>
                    </tr>
                </thead>
                <tbody>
                    ${MAPEL_KOLOM_B.map((m, i) => {
                        const valObj = (nilaiObj.mapel && nilaiObj.mapel[m]) ? nilaiObj.mapel[m] : { nilai: '' };
                        const d = getNilaiDetails(valObj.nilai);
                        return `
                            <tr>
                                <td style="text-align:center;">${i + 1}</td>
                                <td>${m}</td>
                                <td style="text-align:center; font-weight:bold;">${valObj.nilai !== undefined && valObj.nilai !== '' ? valObj.nilai : '-'}</td>
                                <td style="text-align:center; font-weight:bold;">${d.predikat}</td>
                                <td><strong>${d.capaian}</strong><br>${d.rekomendasi}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>

            <table class="data-table" style="margin-top: -4px; margin-bottom: 9px;">
                <tbody>
                    <tr style="background-color: #f2f2f2;">
                        <td width="30%" style="font-weight: bold; text-transform: uppercase;">Nilai Rata-Rata Keseluruhan</td>
                        <td width="7%" style="text-align: center; font-weight: bold; font-size: 10.5pt;">${overall.rataRata}</td>
                        <td width="7%" style="text-align: center; font-weight: bold; font-size: 10.5pt;">${overall.predikat}</td>
                        <td style="text-align: justify;"><strong>Predikat ${overall.label}:</strong> ${overall.keterangan}</td>
                    </tr>
                </tbody>
            </table>

            <div class="title-sec">C. EKSTRAKURIKULER</div>
            <table class="data-table" style="margin-bottom: 0;">
                <thead>
                    <tr>
                        <th width="5%">No</th>
                        <th width="34%">Kegiatan Ekstrakurikuler</th>
                        <th width="11%">Predikat</th>
                        <th>Keterangan</th>
                    </tr>
                </thead>
                <tbody>
                    ${(nilaiObj.ekstra || []).map((e, i) => `
                        <tr>
                            <td style="text-align:center;">${i + 1}</td>
                            <td>${e.nama || '-'}</td>
                            <td style="text-align:center; font-weight:bold;">${e.predikat || '-'}</td>
                            <td>${e.ket || '-'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <div class="page-two">
                <div class="title-sec" style="margin-top: 0;">D. KETIDAKHADIRAN</div>
                <table class="data-table" style="width: 55%; margin-bottom: 14px;">
                    <tr>
                        <td width="60%">Sakit</td>
                        <td style="text-align:center; font-weight:bold;">${nilaiObj.absensi?.sakit || 0} hari</td>
                    </tr>
                    <tr>
                        <td>Izin</td>
                        <td style="text-align:center; font-weight:bold;">${nilaiObj.absensi?.izin || 0} hari</td>
                    </tr>
                    <tr>
                        <td>Tanpa Keterangan</td>
                        <td style="text-align:center; font-weight:bold;">${nilaiObj.absensi?.alpa || 0} hari</td>
                    </tr>
                </table>

                <div class="title-sec">E. CATATAN WALI KELAS</div>
                <div class="box-catatan">
                    ${nilaiObj.catatan || 'Tingkatkan terus prestasi belajar dan semangat belajarmu.'}
                </div>

                ${isGenap ? `
                    <div style="border: 1.5px solid #000; padding: 8px 10px; font-weight: bold; text-align: center; margin-top: 10px; font-size: 11pt; background-color: #f9f9f9;">
                        KEPUTUSAN: Berdasarkan pencapaian hasil belajar, peserta didik dinyatakan <span style="text-decoration: underline; text-transform: uppercase;">${nilaiObj.keputusan || 'NAIK KELAS'}</span>.
                    </div>
                ` : ''}

                <table class="ttd-grid">
                    <tr>
                        <td style="width: 50%;">
                            Mengetahui,<br>Orang Tua / Wali Peserta Didik
                            <br><br><br><br><br>
                            ${ttdOrtuWaliHTML}
                        </td>
                        <td style="width: 50%;">
                            ${db.sekolah.tempatTanggalCetak}<br>Wali Kelas ${siswa.kelas}
                            <br><br><br><br><br>
                            <strong><u>${wali.nama}</u></strong><br>
                            NIP. ${wali.nip}
                        </td>
                    </tr>
                    <tr>
                        <td colspan="2" style="padding-top: 26px; text-align: center;">
                            Mengetahui,<br>Kepala Sekolah
                            <br><br><br><br><br>
                            <strong><u>${db.sekolah.kepsekNama}</u></strong><br>
                            NIP. ${db.sekolah.kepsekNip}
                        </td>
                    </tr>
                </table>
            </div>
        </body>
        </html>
    `);
    printWin.document.close();
}

// === FITUR ADMINISTRASI KELAS TERPADU (4 SUB-TAB: SISWA, NILAI, ABSENSI, DOKUMEN) ===
function initAdministrasiData() {
    if (!db) return;
    if (currentUserRole === 'wali') {
        selectedAdmKelas = currentWaliKelas;
        selectedKelasFilter = currentWaliKelas;
    }

    const filterEl = document.getElementById('filter-adm-kelas');
    if (filterEl) {
        filterEl.value = selectedAdmKelas;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }

    switchAdmSubTab(adminSubTab || 'siswa');
}

function switchAdmSubTab(subTab) {
    adminSubTab = subTab;
    const tabs = ['siswa', 'nilai', 'absensi', 'dokumen'];
    const themes = {
        siswa: {
            active: 'bg-gradient-to-br from-blue-600 to-indigo-700 border-blue-400/50 text-white shadow-lg shadow-blue-600/25',
            inactive: 'bg-slate-900/80 border-blue-500/30 text-blue-300 hover:bg-blue-950/50 hover:border-blue-400/60',
            iconActive: 'bg-white/15 text-white',
            iconInactive: 'bg-blue-500/15 text-blue-400'
        },
        nilai: {
            active: 'bg-gradient-to-br from-emerald-600 to-teal-700 border-emerald-400/50 text-white shadow-lg shadow-emerald-600/25',
            inactive: 'bg-slate-900/80 border-emerald-500/30 text-emerald-300 hover:bg-emerald-950/50 hover:border-emerald-400/60',
            iconActive: 'bg-white/15 text-white',
            iconInactive: 'bg-emerald-500/15 text-emerald-400'
        },
        absensi: {
            active: 'bg-gradient-to-br from-amber-500 to-orange-600 border-amber-300/60 text-white shadow-lg shadow-amber-500/25',
            inactive: 'bg-slate-900/80 border-amber-500/30 text-amber-300 hover:bg-amber-950/50 hover:border-amber-400/60',
            iconActive: 'bg-white/15 text-white',
            iconInactive: 'bg-amber-500/15 text-amber-400'
        },
        dokumen: {
            active: 'bg-gradient-to-br from-purple-600 to-fuchsia-700 border-purple-400/50 text-white shadow-lg shadow-purple-600/25',
            inactive: 'bg-slate-900/80 border-purple-500/30 text-purple-300 hover:bg-purple-950/50 hover:border-purple-400/60',
            iconActive: 'bg-white/15 text-white',
            iconInactive: 'bg-purple-500/15 text-purple-400'
        }
    };

    tabs.forEach(t => {
        const btn = document.getElementById(`btn-adm-${t}`);
        const sec = document.getElementById(`sec-adm-${t}`);
        const isSelected = (t === subTab);

        if (btn) {
            const th = themes[t];
            btn.className = `adm-sub-btn group flex items-center gap-3.5 p-4 rounded-2xl text-left border transition-all duration-200 ${isSelected ? th.active : th.inactive}`;
            const iconBox = btn.querySelector('div:first-child');
            if (iconBox) {
                iconBox.className = `p-3 rounded-xl shrink-0 transition-colors ${isSelected ? th.iconActive : th.iconInactive}`;
            }
        }
        if (sec) {
            sec.classList.toggle('hidden', !isSelected);
        }
    });

    if (subTab === 'siswa') {
        initSiswaTable();
    } else if (subTab === 'nilai') {
        initCapaianData();
    } else if (subTab === 'absensi') {
        renderAdministrasiAbsensi();
    } else if (subTab === 'dokumen') {
        renderAdministrasiDokumen();
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function setAdmKelasFilter(val) {
    if (currentUserRole === 'wali') {
        selectedAdmKelas = currentWaliKelas;
        selectedKelasFilter = currentWaliKelas;
    } else {
        selectedAdmKelas = val;
        selectedKelasFilter = val;
    }
    const filtered = getActiveFilteredSiswa();
    currentSiswaUid = filtered.length > 0 ? filtered[0].uid : null;

    initSiswaTable();
    initCapaianData();
    renderAdministrasiAbsensi();
    renderAdministrasiDokumen();
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function handleUploadAdministrasi(e) {
    e.preventDefault();
    if (!db) return;
    if (!Array.isArray(db.administrasi)) db.administrasi = [];

    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (document.getElementById('adm-kelas')?.value || 'I');
    const kategori = document.getElementById('adm-kategori')?.value || 'Perangkat Pembelajaran';
    const judul = document.getElementById('adm-judul')?.value.trim() || '';
    const catatan = document.getElementById('adm-catatan')?.value.trim() || '-';
    const fileInput = document.getElementById('adm-file');

    if (!judul || !fileInput || !fileInput.files || !fileInput.files[0]) {
        alert('Harap isi judul dokumen dan pilih file PDF/Word/Excel!');
        return;
    }

    const file = fileInput.files[0];
    if (file.size > 2.5 * 1024 * 1024) {
        alert('Ukuran file maksimal 2.5 MB agar sinkronisasi database tetap cepat.');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(evt) {
        const waliObj = db.wali.find(w => w.kelas === kelasTarget);
        db.administrasi.unshift({
            id: 'ADM-' + Date.now(),
            kelas: kelasTarget,
            kategori: kategori,
            judul: judul,
            catatan: catatan,
            fileName: file.name,
            fileType: file.type || 'application/octet-stream',
            fileData: evt.target.result,
            pengunggah: currentUserRole === 'wali' ? (waliObj?.nama || `Wali Kelas ${kelasTarget}`) : 'Admin Sekolah',
            tanggal: new Date().toLocaleDateString('id-ID'),
            statusCetak: 'Belum Dicetak'
        });

        saveDB('administrasi');
        document.getElementById('form-upload-adm')?.reset();
        renderAdministrasiDokumen();
        alert(`Dokumen "${judul}" berhasil diunggah untuk Kelas ${kelasTarget}!`);
    };
    reader.readAsDataURL(file);
}

function renderAdministrasiDokumen() {
    const tbody = document.getElementById('table-body-adm');
    const filterEl = document.getElementById('filter-adm-kelas');
    const formKelasEl = document.getElementById('adm-kelas');

    if (filterEl) {
        filterEl.value = selectedAdmKelas;
        if (currentUserRole === 'wali') filterEl.disabled = true;
    }
    if (formKelasEl) {
        if (currentUserRole === 'wali') {
            formKelasEl.value = currentWaliKelas;
            formKelasEl.disabled = true;
        } else if (selectedAdmKelas !== 'SEMUA') {
            formKelasEl.value = selectedAdmKelas;
        }
    }

    if (!tbody) return;
    const list = (db.administrasi || []).filter(item =>
        selectedAdmKelas === 'SEMUA' ? true : item.kelas === selectedAdmKelas
    );

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-4 text-center text-slate-500">Belum ada dokumen administrasi yang diunggah.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map((item, idx) => {
        const isPdf = (item.fileName || '').toLowerCase().endsWith('.pdf') || (item.fileType || '').includes('pdf');
        const badgeStatus = item.statusCetak === 'Sudah Dicetak'
            ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Sudah Dicetak</span>`
            : `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">Menunggu Print Admin</span>`;

        const adminPrintBtn = currentUserRole === 'admin'
            ? `<button type="button" onclick="printOrDownloadAdm('${item.id}', true)" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded">
                    ${isPdf ? 'Print PDF' : 'Unduh &amp; Print'}
               </button>`
            : '';

        return `
            <tr class="border-b border-slate-800 hover:bg-slate-900/40">
                <td class="p-3">${idx + 1}</td>
                <td class="p-3 font-bold text-blue-400">Kelas ${item.kelas}</td>
                <td class="p-3">
                    <div class="font-bold text-white">${item.judul}</div>
                    <div class="text-[11px] text-slate-400">${item.kategori} • ${item.fileName}</div>
                    <div class="text-[10px] text-slate-500">Catatan: ${item.catatan}</div>
                </td>
                <td class="p-3 text-slate-300">
                    <div>${item.pengunggah}</div>
                    <div class="text-[10px] text-slate-500">${item.tanggal}</div>
                </td>
                <td class="p-3 text-center">${badgeStatus}</td>
                <td class="p-3 text-center space-x-1.5">
                    <button type="button" onclick="printOrDownloadAdm('${item.id}', false)" class="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs rounded">Unduh</button>
                    ${adminPrintBtn}
                    <button type="button" onclick="deleteAdmDokumen('${item.id}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs rounded">Hapus</button>
                </td>
            </tr>
        `;
    }).join('');
}

function printOrDownloadAdm(id, markPrinted) {
    const item = (db.administrasi || []).find(x => x.id === id);
    if (!item || !item.fileData) return;

    if (markPrinted && currentUserRole === 'admin') {
        item.statusCetak = 'Sudah Dicetak';
        saveDB('administrasi');
        renderAdministrasiDokumen();
    }

    const isPdf = (item.fileName || '').toLowerCase().endsWith('.pdf') || (item.fileType || '').includes('pdf');
    if (markPrinted && isPdf) {
        const win = window.open('', '_blank');
        win.document.write(`
            <html>
            <head><title>Cetak ${item.judul}</title></head>
            <body style="margin:0;">
                <iframe src="${item.fileData}" style="width:100%;height:100vh;border:none;" onload="this.contentWindow.focus();this.contentWindow.print();"></iframe>
            </body>
            </html>
        `);
        win.document.close();
    } else {
        const a = document.createElement('a');
        a.href = item.fileData;
        a.download = item.fileName || 'dokumen-administrasi';
        a.click();
    }
}

function deleteAdmDokumen(id) {
    const idx = (db.administrasi || []).findIndex(x => x.id === id);
    if (idx === -1) return;
    if (currentUserRole === 'wali' && db.administrasi[idx].kelas !== currentWaliKelas) {
        alert('Anda tidak memiliki akses menghapus dokumen kelas lain.');
        return;
    }
    if (confirm('Hapus dokumen administrasi ini?')) {
        db.administrasi.splice(idx, 1);
        saveDB('administrasi');
        renderAdministrasiDokumen();
    }
}

function changeAbsenBulan(bulan) {
    selectedAbsenBulan = bulan;
    renderAdministrasiAbsensi();
}

function renderAdministrasiAbsensi() {
    const tbody = document.getElementById('table-body-adm-absensi');
    const bulanEl = document.getElementById('adm-absen-bulan');
    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedAdmKelas === 'SEMUA' ? 'I' : selectedAdmKelas);

    if (bulanEl) bulanEl.value = selectedAbsenBulan;
    if (!tbody) return;

    const siswaKelas = db.siswa.filter(s => s.kelas === kelasTarget);
    if (siswaKelas.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="p-4 text-center text-slate-500">Belum ada data siswa pada Kelas ${kelasTarget}.</td></tr>`;
        return;
    }

    if (!db.absensiBulanan) db.absensiBulanan = {};
    if (!db.absensiBulanan[selectedAbsenBulan]) db.absensiBulanan[selectedAbsenBulan] = {};

    tbody.innerHTML = siswaKelas.map((s, idx) => {
        const rKey = getSiswaRelationKey(s);
        const rec = db.absensiBulanan[selectedAbsenBulan][rKey] || { sakit: 0, izin: 0, alpa: 0 };
        return `
            <tr class="border-b border-slate-800">
                <td class="p-3">${idx + 1}</td>
                <td class="p-3 font-semibold text-white">${s.nama}</td>
                <td class="p-3 text-slate-400">${formatDisplayId(s.nis)} / ${formatDisplayId(s.nisn)}</td>
                <td class="p-2 text-center">
                    <input type="number" min="0" id="bulanan-s-${s.uid}" value="${rec.sakit || 0}" class="w-16 text-center py-1 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                </td>
                <td class="p-2 text-center">
                    <input type="number" min="0" id="bulanan-i-${s.uid}" value="${rec.izin || 0}" class="w-16 text-center py-1 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                </td>
                <td class="p-2 text-center">
                    <input type="number" min="0" id="bulanan-a-${s.uid}" value="${rec.alpa || 0}" class="w-16 text-center py-1 rounded bg-slate-900 border border-slate-700 text-white font-bold">
                </td>
            </tr>
        `;
    }).join('');
}

function saveAbsensiBulanan(syncToRapor) {
    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedAdmKelas === 'SEMUA' ? 'I' : selectedAdmKelas);
    const siswaKelas = db.siswa.filter(s => s.kelas === kelasTarget);

    if (!db.absensiBulanan) db.absensiBulanan = {};
    if (!db.absensiBulanan[selectedAbsenBulan]) db.absensiBulanan[selectedAbsenBulan] = {};

    siswaKelas.forEach(s => {
        const rKey = getSiswaRelationKey(s);
        const sakit = parseInt(document.getElementById(`bulanan-s-${s.uid}`)?.value || '0') || 0;
        const izin = parseInt(document.getElementById(`bulanan-i-${s.uid}`)?.value || '0') || 0;
        const alpa = parseInt(document.getElementById(`bulanan-a-${s.uid}`)?.value || '0') || 0;
        db.absensiBulanan[selectedAbsenBulan][rKey] = { sakit, izin, alpa };
    });

    if (syncToRapor) {
        const isGenap = db.sekolah.semester.includes('2') || db.sekolah.semester.toLowerCase().includes('genap');
        const bulanSemester = isGenap
            ? ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni']
            : ['Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

        siswaKelas.forEach(s => {
            const rKey = getSiswaRelationKey(s);
            let totS = 0, totI = 0, totA = 0;
            bulanSemester.forEach(bln => {
                const r = db.absensiBulanan?.[bln]?.[rKey];
                if (r) {
                    totS += parseInt(r.sakit || 0);
                    totI += parseInt(r.izin || 0);
                    totA += parseInt(r.alpa || 0);
                }
            });

            let nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, s));
            if (!nilaiObj) {
                nilaiObj = { nisn: rKey, siswaUid: s.uid, mapel: {}, ekstra: [], absensi: {}, catatan: '', keputusan: 'Naik Kelas' };
                db.nilai.push(nilaiObj);
            }
            nilaiObj.absensi = { sakit: String(totS), izin: String(totI), alpa: String(totA) };
        });
    }

    saveDB('absensi');
    alert(
        syncToRapor
            ? `Rekap Absensi Bulan ${selectedAbsenBulan} disimpan & total 1 semester berhasil disinkronkan ke Rapor Kelas ${kelasTarget}!`
            : `Rekap Absensi Bulan ${selectedAbsenBulan} untuk Kelas ${kelasTarget} berhasil disimpan!`
    );
}

function printRekapAbsensiBulanan() {
    const kelasTarget = currentUserRole === 'wali'
        ? currentWaliKelas
        : (selectedAdmKelas === 'SEMUA' ? 'I' : selectedAdmKelas);
    const siswaKelas = db.siswa.filter(s => s.kelas === kelasTarget);
    const wali = db.wali.find(w => w.kelas === kelasTarget) || { nama: '................', nip: '................' };

    const rows = siswaKelas.map((s, idx) => {
        const rKey = getSiswaRelationKey(s);
        const rec = db.absensiBulanan?.[selectedAbsenBulan]?.[rKey] || { sakit: 0, izin: 0, alpa: 0 };
        const tot = (parseInt(rec.sakit || 0) + parseInt(rec.izin || 0) + parseInt(rec.alpa || 0));
        return `
            <tr>
                <td style="text-align:center;">${idx + 1}</td>
                <td>${s.nama}</td>
                <td style="text-align:center;">${formatDisplayId(s.nis)}</td>
                <td style="text-align:center;">${rec.sakit || 0}</td>
                <td style="text-align:center;">${rec.izin || 0}</td>
                <td style="text-align:center;">${rec.alpa || 0}</td>
                <td style="text-align:center; font-weight:bold;">${tot}</td>
            </tr>
        `;
    }).join('');

    const win = window.open('', '_blank');
    if (!win) {
        alert("Pop-up cetak diblokir browser.");
        return;
    }
    win.document.write(`
        <html>
        <head>
            <title>Rekap Absensi Bulan ${selectedAbsenBulan} - Kelas ${kelasTarget}</title>
            <style>
                @page { size: 215mm 330mm; margin: 15mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11pt; color: #000; }
                h3 { text-align: center; text-transform: uppercase; margin-bottom: 4px; }
                p.sub { text-align: center; margin-top: 0; margin-bottom: 15px; font-size: 10pt; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #000; padding: 5px 8px; font-size: 10pt; }
                th { background: #f2f2f2; }
                .ttd { width: 100%; margin-top: 30px; text-align: center; }
                .ttd td { border: none; }
            </style>
        </head>
        <body onload="window.print()">
            <h3>REKAPITULASI DAFTAR HADIR PESERTA DIDIK</h3>
            <p class="sub">${db.sekolah.namaSekolah} • Kelas ${kelasTarget} • Bulan ${selectedAbsenBulan} • Tahun Ajaran ${db.sekolah.tahunAjaran}</p>
            <table>
                <thead>
                    <tr>
                        <th width="6%">No</th>
                        <th>Nama Peserta Didik</th>
                        <th width="14%">NIS</th>
                        <th width="10%">Sakit</th>
                        <th width="10%">Izin</th>
                        <th width="10%">Alpa</th>
                        <th width="12%">Jumlah</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
            <table class="ttd">
                <tr>
                    <td width="50%">Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong><u>${db.sekolah.kepsekNama}</u></strong><br>NIP. ${db.sekolah.kepsekNip}</td>
                    <td width="50%">${db.sekolah.tempatTanggalCetak}<br>Wali Kelas ${kelasTarget}<br><br><br><br><strong><u>${wali.nama}</u></strong><br>NIP. ${wali.nip}</td>
                </tr>
            </table>
        </body>
        </html>
    `);
    win.document.close();
}

function backupJSON() {
    if (currentUserRole === 'wali') {
        alert("Pencadangan data penuh dialokasikan khusus untuk Akun Admin Sekolah.");
        return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `BACKUP_RAPOR_SD_${currentNpsn}_${new Date().toISOString().slice(0,10)}.json`);
    dlAnchorElem.click();
}

function restoreJSON(e) {
    if (currentUserRole === 'wali') {
        alert("Pemulihan data dialokasikan khusus untuk Akun Admin Sekolah.");
        return;
    }
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            if (data.sekolah && data.siswa) {
                db = normalizeSchoolData(data, currentNpsn);
                saveDB('full');
                alert("Data Rapor berhasil dipulihkan secara penuh!");
                location.reload();
            } else {
                alert("Format file backup JSON tidak valid!");
            }
        } catch (err) {
            alert("Gagal membaca file JSON!");
        }
    };
    reader.readAsText(file);
}

function prosesKenaikanKelasMasal() {
    if (currentUserRole === 'wali') {
        alert("Proses Kenaikan Kelas Masal hanya dapat dilakukan oleh Admin Sekolah.");
        return;
    }
    if (!db || !db.siswa || db.siswa.length === 0) {
        alert("Tidak ada data siswa untuk diproses!");
        return;
    }

    const konfirmasi = confirm(
        "Apakah Anda yakin ingin memproses Kenaikan Kelas Masal untuk Tahun Ajaran Baru?\n\n" +
        "1. Sistem akan otomatis mengunduh file Backup JSON sebagai arsip.\n" +
        "2. Siswa Kelas I - V akan dinaikkan 1 tingkat.\n" +
        "3. Siswa Kelas VI akan dinyatakan LULUS & dikeluarkan dari daftar aktif.\n" +
        "4. Data nilai lama akan di-reset untuk tahun ajaran baru."
    );

    if (!konfirmasi) return;

    backupJSON();

    const mapKenaikan = {
        'I': 'II',
        'II': 'III',
        'III': 'IV',
        'IV': 'V',
        'V': 'VI'
    };

    let jumlahNaik = 0;
    let jumlahLulus = 0;
    const siswaAktifBaru = [];

    db.siswa.forEach(siswa => {
        if (siswa.kelas === 'VI') {
            jumlahLulus++;
        } else if (mapKenaikan[siswa.kelas]) {
            siswa.kelas = mapKenaikan[siswa.kelas];
            siswaAktifBaru.push(siswa);
            jumlahNaik++;
        } else {
            siswaAktifBaru.push(siswa);
        }
    });

    db.siswa = siswaAktifBaru;
    db.nilai = [];

    if (db.sekolah && db.sekolah.tahunAjaran) {
        const parts = db.sekolah.tahunAjaran.split('/');
        if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
            const thnAwal = parseInt(parts[0]) + 1;
            const thnAkhir = parseInt(parts[1]) + 1;
            db.sekolah.tahunAjaran = `${thnAwal}/${thnAkhir}`;
        }
    }
    
    if (db.sekolah) {
        db.sekolah.semester = '1 (Ganjil)';
    }

    saveDB('full');

    alert(
        `Proses Kenaikan Kelas Berhasil Diproses!\n\n` +
        `• Siswa Naik Kelas: ${jumlahNaik} Siswa\n` +
        `• Siswa Lulus (Kelas VI): ${jumlahLulus} Siswa\n` +
        `• Tahun Ajaran Diperbarui: ${db.sekolah.tahunAjaran} - ${db.sekolah.semester}\n\n` +
        `File cadangan JSON riwayat lama telah berhasil diunduh.`
    );

    renderView();
}

// === PANEL KONTROL SUPER ADMIN (PEMILIK APLIKASI + MODE MAINTENANCE) ===
function renderSuperAdminPanel() {
    document.getElementById('login-modal')?.classList.add('hidden');
    document.getElementById('spmb-public-view')?.classList.add('hidden');
    document.getElementById('main-app')?.classList.remove('hidden');

    const userDisplay = document.getElementById('user-display');
    if (userDisplay) {
        userDisplay.innerHTML = `PEMILIK APLIKASI <span class="px-1.5 py-0.5 text-[9px] bg-amber-500/20 text-amber-300 rounded font-bold">Super Admin</span>`;
    }

    const container = document.getElementById('content-container');
    if (!container) return;

    const isMaint = multiDb?.maintenance?.active === true;
    const maintMsg = multiDb?.maintenance?.message || 'Sistem sedang dalam pemeliharaan & pembaruan fitur. Silakan login kembali beberapa saat lagi.';

    const schools = multiDb.schools || {};
    const npsnKeys = Object.keys(schools);

    const rows = npsnKeys.length === 0
        ? `<tr><td colspan="6" class="p-4 text-center text-slate-500">Belum ada sekolah terdaftar.</td></tr>`
        : npsnKeys.map((npsn, idx) => {
            const sc = schools[npsn];
            const isPending = sc.status === 'pending';
            const statusBadge = isPending
                ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">Menunggu Konfirmasi</span>`
                : `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Aktif</span>`;

            return `
                <tr class="border-b border-slate-800 hover:bg-slate-900/40">
                    <td class="p-3">${idx + 1}</td>
                    <td class="p-3 font-mono font-bold text-blue-400">${npsn}</td>
                    <td class="p-3 font-semibold text-white">
                        <div>${sc.sekolah?.namaSekolah || '-'}</div>
                        <div class="text-[10px] text-slate-400">Daftar: ${sc.tglDaftar || '-'}</div>
                    </td>
                    <td class="p-3 text-slate-300">${sc.waOperator || '-'}</td>
                    <td class="p-3 text-center">${statusBadge}</td>
                    <td class="p-3 text-center space-x-1.5">
                        <button type="button" onclick="impersonateSchool('${npsn}')" class="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg" title="Masuk ke Rapor sekolah ini untuk pengujian">
                            🔍 Masuk Rapor
                        </button>
                        ${isPending
                            ? `<button type="button" onclick="setSchoolStatus('${npsn}', 'active')" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg">Setujui / Aktifkan</button>`
                            : `<button type="button" onclick="setSchoolStatus('${npsn}', 'pending')" class="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-lg">Nonaktifkan</button>`
                        }
                        <button type="button" onclick="deleteSchool('${npsn}')" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg">Hapus</button>
                    </td>
                </tr>
            `;
        }).join('');

    container.innerHTML = `
        <div class="space-y-6">
            <div class="glass-card p-6 rounded-2xl border ${isMaint ? 'border-amber-500/50 bg-amber-500/5' : 'border-slate-800'} space-y-4">
                <div class="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-4">
                    <div>
                        <div class="flex items-center gap-2.5">
                            <h2 class="text-base font-bold text-white uppercase">Kontrol Pemeliharaan Aplikasi (Mode Maintenance)</h2>
                            ${isMaint
                                ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-500 text-slate-950 animate-pulse">SEDANG AKTIF</span>`
                                : `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">NORMAL (ONLINE)</span>`
                            }
                        </div>
                        <p class="text-xs text-slate-400 mt-1">Aktifkan sebelum mengunggah pembaruan kode agar Admin Sekolah &amp; Wali Kelas tidak bisa login sementara.</p>
                    </div>
                    <button type="button" onclick="toggleMaintenanceMode()" class="px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-lg transition-all ${isMaint ? 'bg-emerald-600 hover:bg-emerald-500 text-white' : 'bg-amber-500 hover:bg-amber-400 text-slate-950'}">
                        ${isMaint ? '✅ Nonaktifkan Maintenance (Buka Login)' : '⚠️ Aktifkan Mode Maintenance'}
                    </button>
                </div>

                <div class="space-y-2">
                    <label class="block text-xs font-semibold text-slate-300">Pesan Pemberitahuan di Halaman Login:</label>
                    <div class="flex flex-col sm:flex-row gap-2">
                        <input type="text" id="maint-message-input" value="${maintMsg.replace(/"/g, '&quot;')}" class="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500" placeholder="Tulis pesan pemberitahuan maintenance...">
                        <button type="button" onclick="saveMaintenanceMessage()" class="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl">
                            Simpan Pesan
                        </button>
                    </div>
                </div>
            </div>

            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
                <div class="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-4">
                    <div>
                        <h2 class="text-lg font-bold text-white">PANEL KONTROL PEMILIK APLIKASI (MULTI-SEKOLAH)</h2>
                        <p class="text-xs text-slate-400">Kelola persetujuan, aktivasi, dan daftar sekolah yang mendaftar di aplikasi</p>
                    </div>
                    <span class="px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-xl text-xs font-bold">
                        Total Sekolah: ${npsnKeys.length}
                    </span>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs text-slate-300">
                        <thead class="bg-slate-900 text-slate-400 uppercase">
                            <tr>
                                <th class="p-3">No</th>
                                <th class="p-3">NPSN</th>
                                <th class="p-3">Nama Sekolah</th>
                                <th class="p-3">WA Operator</th>
                                <th class="p-3 text-center">Status</th>
                                <th class="p-3 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function toggleMaintenanceMode() {
    if (!multiDb.maintenance) {
        multiDb.maintenance = { active: false, message: '' };
    }
    const nextState = !multiDb.maintenance.active;
    const msgInput = document.getElementById('maint-message-input')?.value.trim();
    if (msgInput) {
        multiDb.maintenance.message = msgInput;
    }

    const confirmText = nextState
        ? "Aktifkan Mode Maintenance sekarang?\n\nSeluruh Admin Sekolah & Wali Kelas tidak akan dapat login (dan yang sedang aktif akan otomatis keluar) hingga Anda menonaktifkannya kembali."
        : "Nonaktifkan Mode Maintenance sekarang?\n\nSeluruh Admin Sekolah & Wali Kelas akan dapat kembali login secara normal.";

    if (!confirm(confirmText)) return;

    multiDb.maintenance.active = nextState;
    saveDB('full');
    renderSuperAdminPanel();
    alert(
        nextState
            ? "⚠️ Mode Maintenance DIAKTIFKAN! Akses login sekolah & wali kelas kini dikunci sementara."
            : "✅ Mode Maintenance DINONAKTIFKAN! Aplikasi kembali dibuka untuk seluruh pengguna."
    );
}

function saveMaintenanceMessage() {
    const msgInput = document.getElementById('maint-message-input')?.value.trim();
    if (!msgInput) {
        alert("Pesan pemberitahuan tidak boleh kosong!");
        return;
    }
    if (!multiDb.maintenance) {
        multiDb.maintenance = { active: false, message: msgInput };
    } else {
        multiDb.maintenance.message = msgInput;
    }
    saveDB('full');
    renderSuperAdminPanel();
    alert("Pesan pemberitahuan maintenance berhasil diperbarui!");
}

function setSchoolStatus(npsn, newStatus) {
    if (!multiDb.schools || !multiDb.schools[npsn]) return;
    multiDb.schools[npsn].status = newStatus;
    saveDB('full');
    renderSuperAdminPanel();
    const label = newStatus === 'active' ? 'AKTIF (Disetujui)' : 'NONAKTIF (Menunggu Konfirmasi)';
    alert(`Status sekolah ${multiDb.schools[npsn].sekolah.namaSekolah} berhasil diubah menjadi: ${label}`);
}

function deleteSchool(npsn) {
    if (!multiDb.schools || !multiDb.schools[npsn]) return;
    if (confirm(`Yakin ingin menghapus permanen data sekolah ${multiDb.schools[npsn].sekolah.namaSekolah} (NPSN: ${npsn})?`)) {
        delete multiDb.schools[npsn];
        saveDB('full');
        renderSuperAdminPanel();
    }
}

// === FITUR LOGIN UJI COBA RAPOR OLEH SUPER ADMIN ===
function impersonateSchool(npsn) {
    if (!multiDb.schools || !multiDb.schools[npsn]) {
        alert("Data sekolah tidak ditemukan!");
        return;
    }

    const schoolAcc = normalizeSchoolData(multiDb.schools[npsn], npsn);
    
    currentNpsn = npsn;
    currentUserRole = 'admin';
    currentWaliKelas = null;
    selectedKelasFilter = 'SEMUA';
    selectedAdmKelas = 'SEMUA';
    currentSiswaUid = null;
    currentTab = 'dashboard';

    sessionStorage.setItem('RAPOR_CURRENT_NPSN', currentNpsn);
    sessionStorage.setItem('RAPOR_USER_ROLE', 'admin');
    sessionStorage.setItem('RAPOR_LOGGED_IN', 'true');
    sessionStorage.setItem('RAPOR_SUPERADMIN_IMPERSONATE', 'true');
    sessionStorage.removeItem('RAPOR_WALI_KELAS');

    db = schoolAcc;
    getSelectedSiswa();
    checkAuth();
    renderView();
}

function returnToSuperAdmin() {
    currentNpsn = null;
    currentUserRole = 'superadmin';
    currentWaliKelas = null;
    db = null;

    sessionStorage.setItem('RAPOR_USER_ROLE', 'superadmin');
    sessionStorage.setItem('RAPOR_LOGGED_IN', 'true');
    sessionStorage.removeItem('RAPOR_CURRENT_NPSN');
    sessionStorage.removeItem('RAPOR_WALI_KELAS');
    sessionStorage.removeItem('RAPOR_SUPERADMIN_IMPERSONATE');

    renderSuperAdminPanel();
}

// === BACKUP IDENTITAS PESERTA DIDIK TERSENDIRI (FORMAT EXCEL .XLS RAPI) ===
function backupIdentitasSiswaExcel(modeOverride) {
    if (!db || !db.sekolah) {
        alert("Data sekolah belum dimuat!");
        return;
    }

    const selectEl = document.getElementById('backup-identitas-kelas');
    let kelasFilter = modeOverride === 'FILTER_AKTIF'
        ? selectedAdmKelas
        : (selectEl ? selectEl.value : 'SEMUA');

    if (currentUserRole === 'wali' && currentWaliKelas) {
        kelasFilter = currentWaliKelas;
    }

    let daftarSiswa = Array.isArray(db.siswa) ? [...db.siswa] : [];
    if (kelasFilter !== 'SEMUA') {
        daftarSiswa = daftarSiswa.filter(s => String(s.kelas).trim().toUpperCase() === kelasFilter);
    }

    if (daftarSiswa.length === 0) {
        alert(`Tidak ada data identitas siswa untuk ${kelasFilter === 'SEMUA' ? 'Semua Kelas' : 'Kelas ' + kelasFilter}!`);
        return;
    }

    const urutanKelas = { 'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6 };
    daftarSiswa.sort((a, b) => {
        const kA = urutanKelas[a.kelas] || 99;
        const kB = urutanKelas[b.kelas] || 99;
        if (kA !== kB) return kA - kB;
        return (a.nama || '').localeCompare(b.nama || '');
    });

    const esc = (val) => String(val ?? '-')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const rowsHtml = daftarSiswa.map((s, idx) => {
        const bgRow = idx % 2 === 1 ? 'background-color: #f8fafc;' : 'background-color: #ffffff;';
        return `
            <tr style="${bgRow}">
                <td style="text-align: center;">${idx + 1}</td>
                <td style="text-align: center; font-weight: bold;">${esc(s.kelas)}</td>
                <td class="text-fmt" style="text-align: center;">${esc(formatDisplayId(s.nis))}</td>
                <td class="text-fmt" style="text-align: center;">${esc(formatDisplayId(s.nisn))}</td>
                <td style="font-weight: bold;">${esc(s.nama)}</td>
                <td>${esc(s.ttl)}</td>
                <td style="text-align: center;">${esc(s.jk)}</td>
                <td style="text-align: center;">${esc(s.agama)}</td>
                <td style="text-align: center;">${esc(s.statusKeluarga)}</td>
                <td style="text-align: center;">${esc(s.anakKe)}</td>
                <td>${esc(s.alamat)}</td>
                <td class="text-fmt" style="text-align: center;">${esc(s.telp)}</td>
                <td>${esc(s.sekolahAsal)}</td>
                <td style="text-align: center;">${esc(s.diterimaKelas)}</td>
                <td>${esc(s.diterimaTanggal)}</td>
                <td>${esc(s.ayah)}</td>
                <td>${esc(s.ibu)}</td>
                <td>${esc(s.alamatOrangTua)}</td>
                <td>${esc(s.pekerjaanAyah)}</td>
                <td>${esc(s.pekerjaanIbu)}</td>
                <td>${esc(s.namaWali)}</td>
                <td>${esc(s.alamatWali)}</td>
                <td>${esc(s.pekerjaanWali)}</td>
            </tr>
        `;
    }).join('');

    const labelKelas = kelasFilter === 'SEMUA' ? 'Semua Kelas (I - VI)' : `Kelas ${kelasFilter}`;
    const tanggalUnduh = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

    const excelHtml = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office"
              xmlns:x="urn:schemas-microsoft-com:office:excel"
              xmlns="http://www.w3.org/TR/REC-html40">
        <head>
            <meta charset="UTF-8">
            <!--[if gte mso 9]>
            <xml>
                <x:ExcelWorkbook>
                    <x:ExcelWorksheets>
                        <x:ExcelWorksheet>
                            <x:Name>Identitas Siswa</x:Name>
                            <x:WorksheetOptions>
                                <x:DisplayGridlines/>
                                <x:FreezePanes/>
                                <x:FrozenNoSplit/>
                                <x:SplitHorizontal>6</x:SplitHorizontal>
                                <x:TopRowBottomPane>6</x:TopRowBottomPane>
                            </x:WorksheetOptions>
                        </x:ExcelWorksheet>
                    </x:ExcelWorksheets>
                </x:ExcelWorkbook>
            </xml>
            <![endif]-->
            <style>
                body { font-family: Calibri, Arial, sans-serif; font-size: 11pt; }
                .title { font-size: 14pt; font-weight: bold; text-align: center; text-transform: uppercase; }
                .subtitle { font-size: 11pt; font-weight: bold; text-align: center; }
                .meta { font-size: 10pt; color: #334155; }
                table.data { border-collapse: collapse; width: 100%; }
                table.data th {
                    background-color: #1e3a8a;
                    color: #ffffff;
                    font-weight: bold;
                    text-align: center;
                    vertical-align: middle;
                    border: 1px solid #0f172a;
                    padding: 8px 6px;
                    font-size: 10.5pt;
                }
                table.data td {
                    border: 1px solid #94a3b8;
                    padding: 6px 8px;
                    vertical-align: middle;
                    font-size: 10.5pt;
                    white-space: nowrap;
                }
                .text-fmt { mso-number-format: "\\@"; }
            </style>
        </head>
        <body>
            <table>
                <tr><td colspan="23" class="title">DATA INDUK &amp; IDENTITAS PESERTA DIDIK</td></tr>
                <tr><td colspan="23" class="subtitle">${esc(db.sekolah.namaSekolah)} (NPSN: ${esc(db.sekolah.npsn || currentNpsn)})</td></tr>
                <tr><td colspan="23" class="meta" style="text-align:center;">Filter: ${esc(labelKelas)} | Tahun Ajaran: ${esc(db.sekolah.tahunAjaran)} | Tanggal Backup: ${esc(tanggalUnduh)} | Total: ${daftarSiswa.length} Siswa</td></tr>
                <tr><td colspan="23"></td></tr>
            </table>

            <table class="data">
                <colgroup>
                    <col style="width: 40px;">
                    <col style="width: 55px;">
                    <col style="width: 95px;">
                    <col style="width: 115px;">
                    <col style="width: 220px;">
                    <col style="width: 175px;">
                    <col style="width: 105px;">
                    <col style="width: 120px;">
                    <col style="width: 130px;">
                    <col style="width: 70px;">
                    <col style="width: 210px;">
                    <col style="width: 120px;">
                    <col style="width: 150px;">
                    <col style="width: 95px;">
                    <col style="width: 130px;">
                    <col style="width: 170px;">
                    <col style="width: 170px;">
                    <col style="width: 210px;">
                    <col style="width: 140px;">
                    <col style="width: 140px;">
                    <col style="width: 160px;">
                    <col style="width: 190px;">
                    <col style="width: 140px;">
                </colgroup>
                <thead>
                    <tr>
                        <th rowspan="2">No</th>
                        <th rowspan="2">Kelas</th>
                        <th rowspan="2">NIS</th>
                        <th rowspan="2">NISN</th>
                        <th rowspan="2">Nama Lengkap Peserta Didik</th>
                        <th rowspan="2">Tempat, Tanggal Lahir</th>
                        <th rowspan="2">Jenis Kelamin</th>
                        <th rowspan="2">Agama</th>
                        <th rowspan="2">Status Keluarga</th>
                        <th rowspan="2">Anak Ke-</th>
                        <th rowspan="2">Alamat Peserta Didik</th>
                        <th rowspan="2">No. Telepon</th>
                        <th rowspan="2">Sekolah Asal (TK)</th>
                        <th colspan="2">Diterima di Sekolah Ini</th>
                        <th colspan="2">Nama Orang Tua</th>
                        <th rowspan="2">Alamat Orang Tua</th>
                        <th colspan="2">Pekerjaan Orang Tua</th>
                        <th colspan="3">Data Wali Peserta Didik</th>
                    </tr>
                    <tr>
                        <th>Di Kelas</th>
                        <th>Tanggal</th>
                        <th>Ayah</th>
                        <th>Ibu</th>
                        <th>Ayah</th>
                        <th>Ibu</th>
                        <th>Nama Wali</th>
                        <th>Alamat Wali</th>
                        <th>Pekerjaan Wali</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        </body>
        </html>
    `;

    const blob = new Blob(['\uFEFF' + excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const namaSekolahClean = (db.sekolah.namaSekolah || 'SD').replace(/[^a-zA-Z0-9]/g, '_');
    const namaKelasClean = kelasFilter === 'SEMUA' ? 'Semua_Kelas' : `Kelas_${kelasFilter}`;
    const tglFile = new Date().toISOString().slice(0, 10);

    a.href = url;
    a.download = `BACKUP_IDENTITAS_SISWA_${namaSekolahClean}_${namaKelasClean}_${tglFile}.xls`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// === IMPOR KOLEKTIF BIODATA CSV ===
function uploadFormBiodataCSV(event) {
    if (!db) return;
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const text = e.target.result.replace(/^\uFEFF/, '');
            const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
            if (lines.length < 2) {
                alert("File CSV kosong atau tidak memiliki baris data!");
                return;
            }

            const delimiter = lines[0].includes(';') ? ';' : ',';
            const parseLine = (row) => {
                const res = [];
                let cur = '', inQuotes = false;
                for (let i = 0; i < row.length; i++) {
                    const ch = row[i];
                    if (ch === '"') {
                        if (inQuotes && row[i + 1] === '"') { cur += '"'; i++; }
                        else { inQuotes = !inQuotes; }
                    } else if (ch === delimiter && !inQuotes) {
                        res.push(cur.trim()); cur = '';
                    } else {
                        cur += ch;
                    }
                }
                res.push(cur.trim());
                return res;
            };

            if (!Array.isArray(db.siswa)) db.siswa = [];
            let jumlahTambah = 0;
            let jumlahUpdate = 0;

            for (let i = 1; i < lines.length; i++) {
                const cols = parseLine(lines[i]);
                const nama = (cols[4] || '').trim();
                if (!nama) continue;

                const kelasRaw = (cols[1] || 'I').trim().toUpperCase();
                const kelas = (currentUserRole === 'wali' && currentWaliKelas)
                    ? currentWaliKelas
                    : (KELAS_LIST.includes(kelasRaw) ? kelasRaw : 'I');

                const nis = isBlankId(cols[2]) ? '-' : String(cols[2]).trim();
                const nisn = isBlankId(cols[3]) ? '-' : String(cols[3]).trim();

                const existingIdx = db.siswa.findIndex(s =>
                    (!isBlankId(nisn) && !isBlankId(s.nisn) && String(s.nisn).trim() === nisn) ||
                    (s.nama.toLowerCase() === nama.toLowerCase() && s.kelas === kelas)
                );

                const dataBaru = {
                    kelas: kelas,
                    nis: nis,
                    nisn: nisn,
                    nama: nama,
                    ttl: cols[5] || '',
                    jk: cols[6] || 'Laki-Laki',
                    agama: cols[7] || '',
                    statusKeluarga: cols[8] || 'Anak Kandung',
                    anakKe: cols[9] || 1,
                    alamat: cols[10] || '',
                    telp: cols[11] || '',
                    sekolahAsal: cols[12] || '',
                    diterimaKelas: cols[13] || 'I',
                    diterimaTanggal: cols[14] || '',
                    ayah: cols[15] || '',
                    ibu: cols[16] || '',
                    alamatOrangTua: cols[17] || '',
                    pekerjaanAyah: cols[18] || '',
                    pekerjaanIbu: cols[19] || '',
                    namaWali: cols[20] || '-',
                    alamatWali: cols[21] || '-',
                    pekerjaanWali: cols[22] || '-'
                };

                if (existingIdx !== -1) {
                    db.siswa[existingIdx] = { ...db.siswa[existingIdx], ...dataBaru };
                    jumlahUpdate++;
                } else {
                    db.siswa.push({
                        uid: `SIS-${currentNpsn}-${kelas}-${Date.now()}-${i}`,
                        noUrut: db.siswa.length + 1,
                        ...dataBaru
                    });
                    jumlahTambah++;
                }
            }

            saveDB('siswa');
            event.target.value = '';
            renderView();
            alert(
                `Impor Biodata CSV Berhasil!\n\n` +
                `• Siswa Baru Ditambahkan: ${jumlahTambah} siswa\n` +
                `• Data Siswa Diperbarui: ${jumlahUpdate} siswa`
            );
        } catch (err) {
            alert("Gagal memproses file CSV: " + err.message);
        }
    };
    reader.readAsText(file);
}

// =========================================================================
// FORM BIODATA & NILAI RAPOR DALAM FORMAT EXCEL (.XLSX) RAPI
// =========================================================================

// 1. UNDUH TEMPLATE EXCEL BIODATA SISWA
function downloadFormBiodataExcel() {
    if (typeof XLSX === 'undefined') return alert("Pustaka Excel belum termuat. Periksa koneksi internet Anda.");
    if (!db || !db.sekolah) return alert("Data sekolah belum dimuat.");

    const activeKelas = (currentUserRole === 'wali' && currentWaliKelas)
        ? currentWaliKelas
        : (document.getElementById('filter-adm-kelas')?.value || selectedAdmKelas || 'VI');
    const targetKelas = activeKelas === 'SEMUA' ? 'VI' : activeKelas;

    const headers = [
        "No", "Nama Lengkap", "Kelas (I-VI)", "NIS", "NISN",
        "Tempat Tanggal Lahir", "Jenis Kelamin (Laki-Laki/Perempuan)",
        "Agama", "Status Keluarga", "Anak Ke", "Alamat Siswa",
        "Telepon", "Sekolah Asal", "Diterima di Kelas", "Diterima Tanggal",
        "Nama Ayah", "Nama Ibu", "Alamat Orang Tua",
        "Pekerjaan Ayah", "Pekerjaan Ibu",
        "Nama Wali", "Alamat Wali", "Pekerjaan Wali"
    ];

    const existingSiswa = getActiveFilteredSiswa();
    const rows = [headers];

    if (existingSiswa.length > 0) {
        existingSiswa.forEach((s, idx) => {
            rows.push([
                idx + 1,
                s.nama || "",
                s.kelas || targetKelas,
                formatDisplayId(s.nis),
                formatDisplayId(s.nisn),
                s.ttl || "-",
                s.jk || "Laki-Laki",
                s.agama || "Katolik",
                s.statusKeluarga || "Anak Kandung",
                Number(s.anakKe) || 1,
                s.alamat || "-",
                s.telp || "-",
                s.sekolahAsal || "-",
                s.diterimaKelas || "I",
                s.diterimaTanggal || "-",
                s.ayah || "-",
                s.ibu || "-",
                s.alamatOrangTua || "-",
                s.pekerjaanAyah || "-",
                s.pekerjaanIbu || "-",
                s.namaWali || "-",
                s.alamatWali || "-",
                s.pekerjaanWali || "-"
            ]);
        });
    } else {
        rows.push([
            1, "CONTOH: MARIA GORETI", targetKelas, "1024", "0145678901",
            "Soe, 12 Mei 2014", "Perempuan", "Katolik", "Anak Kandung", 1,
            "Jl. Diponegoro No. 10, Soe", "-", "TK Negeri Pembina", "I", "15 Juli 2020",
            "Yohanes Goreti", "Theresia Kase", "Jl. Diponegoro No. 10, Soe",
            "Petani", "Ibu Rumah Tangga", "-", "-", "-"
        ]);
    }

    const ws = XLSX.utils.aoa_to_sheet(rows);
    ws['!cols'] = [
        { wch: 5 },  { wch: 28 }, { wch: 13 }, { wch: 12 }, { wch: 15 },
        { wch: 24 }, { wch: 28 }, { wch: 14 }, { wch: 18 }, { wch: 10 },
        { wch: 30 }, { wch: 14 }, { wch: 22 }, { wch: 16 }, { wch: 18 },
        { wch: 24 }, { wch: 24 }, { wch: 30 }, { wch: 18 }, { wch: 18 },
        { wch: 20 }, { wch: 24 }, { wch: 18 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Biodata Siswa");
    const namaSekolahClean = (db.sekolah.namaSekolah || 'SD').replace(/[^a-zA-Z0-9]/g, '_');
    XLSX.writeFile(wb, `Form_Biodata_Siswa_${namaSekolahClean}_Kelas_${activeKelas}.xlsx`);
}

// 2. IMPOR BIODATA SISWA DARI FILE EXCEL (.XLSX / .XLS / .CSV)
function uploadFormBiodataExcel(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!db) return;

    if (file.name.toLowerCase().endsWith('.csv') && typeof XLSX === 'undefined') {
        uploadFormBiodataCSV(event);
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

            if (rows.length < 2) return alert("File Excel kosong atau tidak sesuai format template.");
            if (!Array.isArray(db.siswa)) db.siswa = [];

            let jumlahTambah = 0;
            let jumlahUpdate = 0;
            const lockedKelas = (currentUserRole === 'wali' && currentWaliKelas) ? currentWaliKelas : null;

            for (let i = 1; i < rows.length; i++) {
                const r = rows[i];
                const nama = String(r[1] || "").trim();
                if (!nama || nama.toUpperCase().startsWith("CONTOH:")) continue;

                const kelasRaw = String(r[2] || "I").trim().toUpperCase();
                const kelasFinal = lockedKelas || (KELAS_LIST.includes(kelasRaw) ? kelasRaw : "I");
                const nis = isBlankId(r[3]) ? '-' : String(r[3]).trim();
                const nisn = isBlankId(r[4]) ? '-' : String(r[4]).trim();

                const existingIdx = db.siswa.findIndex(s =>
                    (!isBlankId(nisn) && !isBlankId(s.nisn) && String(s.nisn).trim() === nisn) ||
                    (s.nama.toLowerCase() === nama.toLowerCase() && s.kelas === kelasFinal)
                );

                const dataBaru = {
                    nama: nama,
                    kelas: kelasFinal,
                    nis: nis,
                    nisn: nisn,
                    ttl: String(r[5] || "-").trim(),
                    jk: String(r[6] || "Laki-Laki").trim(),
                    agama: String(r[7] || "Katolik").trim(),
                    statusKeluarga: String(r[8] || "Anak Kandung").trim(),
                    anakKe: Number(r[9]) || 1,
                    alamat: String(r[10] || "-").trim(),
                    telp: String(r[11] || "-").trim(),
                    sekolahAsal: String(r[12] || "-").trim(),
                    diterimaKelas: String(r[13] || "I").trim(),
                    diterimaTanggal: String(r[14] || "-").trim(),
                    ayah: String(r[15] || "-").trim(),
                    ibu: String(r[16] || "-").trim(),
                    alamatOrangTua: String(r[17] || "-").trim(),
                    pekerjaanAyah: String(r[18] || "-").trim(),
                    pekerjaanIbu: String(r[19] || "-").trim(),
                    namaWali: String(r[20] || "-").trim(),
                    alamatWali: String(r[21] || "-").trim(),
                    pekerjaanWali: String(r[22] || "-").trim()
                };

                if (existingIdx !== -1) {
                    db.siswa[existingIdx] = { ...db.siswa[existingIdx], ...dataBaru };
                    jumlahUpdate++;
                } else {
                    db.siswa.push({
                        uid: `SIS-${currentNpsn}-${kelasFinal}-${Date.now()}-${i}`,
                        noUrut: db.siswa.length + 1,
                        ...dataBaru
                    });
                    jumlahTambah++;
                }
            }

            saveDB('siswa');
            renderView();
            alert(
                `Impor Biodata Excel Berhasil!\n\n` +
                `• Siswa Baru Ditambahkan: ${jumlahTambah} siswa\n` +
                `• Data Siswa Diperbarui: ${jumlahUpdate} siswa`
            );
        } catch (err) {
            console.error(err);
            alert("Gagal membaca file Excel. Pastikan menggunakan template yang disediakan.");
        } finally {
            event.target.value = "";
        }
    };
    reader.readAsArrayBuffer(file);
}

// 3. UNDUH FORM NILAI RAPOR EXCEL
function downloadFormNilaiExcel() {
    if (typeof XLSX === 'undefined') return alert("Pustaka Excel belum termuat.");
    if (!db || !db.sekolah) return alert("Data sekolah belum dimuat.");

    const activeKelas = (currentUserRole === 'wali' && currentWaliKelas)
        ? currentWaliKelas
        : (document.getElementById('filter-adm-kelas')?.value || selectedAdmKelas || 'SEMUA');

    const listSiswa = getActiveFilteredSiswa();
    if (listSiswa.length === 0) {
        return alert("Belum ada data siswa pada kelas yang dipilih. Tambahkan siswa terlebih dahulu.");
    }

    const headers = ["No", "Kelas", "NIS", "NISN", "Nama Peserta Didik", "Mata Pelajaran", "UH 1", "UH 2", "UH 3", "UTS", "UAS", "Rata2 Rapor"];
    const rows = [headers];

    let no = 1;
    listSiswa.forEach(s => {
        const isKelasTinggi = ['III', 'IV', 'V', 'VI'].includes(s.kelas);
        const listMapel = isKelasTinggi ? ALL_MAPEL_HEADER : ALL_MAPEL_HEADER.filter(m => m !== 'IPAS');
        const nObj = (db.nilai || []).find(n => isNilaiMatchSiswa(n, s)) || { mapel: {} };

        listMapel.forEach(mapelNama => {
            const mData = nObj.mapel?.[mapelNama] || {};
            rows.push([
                no++,
                s.kelas,
                formatDisplayId(s.nis),
                formatDisplayId(s.nisn),
                s.nama,
                mapelNama,
                mData.uh1 ?? "",
                mData.uh2 ?? "",
                mData.uh3 ?? "",
                mData.uts ?? "",
                mData.uas ?? "",
                mData.nilai ?? ""
            ]);
        });
    });

    const ws = XLSX.utils.aoa_to_sheet(rows);
    ws['!cols'] = [
        { wch: 5 },  { wch: 8 },  { wch: 12 }, { wch: 15 }, { wch: 28 },
        { wch: 42 }, { wch: 8 },  { wch: 8 },  { wch: 8 },
        { wch: 8 },  { wch: 8 },  { wch: 12 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Input Nilai Rapor");
    const namaSekolahClean = (db.sekolah.namaSekolah || 'SD').replace(/[^a-zA-Z0-9]/g, '_');
    XLSX.writeFile(wb, `Form_Nilai_Rapor_${namaSekolahClean}_Kelas_${activeKelas}.xlsx`);
}

// 4. IMPOR NILAI RAPOR DARI FILE EXCEL (.XLSX / .XLS / .CSV)
function uploadFormNilaiExcel(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (!db) return;

    if (file.name.toLowerCase().endsWith('.csv') && typeof XLSX === 'undefined') {
        uploadFormNilaiCSV(event);
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

            if (rows.length < 2) return alert("File Excel nilai kosong.");
            if (!Array.isArray(db.nilai)) db.nilai = [];

            let updatedRows = 0;
            for (let i = 1; i < rows.length; i++) {
                const r = rows[i];
                const kelasExcel = String(r[1] || "").trim().toUpperCase();
                const nisnExcel = isBlankId(r[3]) ? '-' : String(r[3]).trim();
                const namaExcel = String(r[4] || "").trim();
                const mapelNama = String(r[5] || "").trim();

                if (!mapelNama || !namaExcel) continue;
                if (currentUserRole === 'wali' && kelasExcel && kelasExcel !== currentWaliKelas) continue;

                const siswa = db.siswa.find(s =>
                    (!isBlankId(nisnExcel) && !isBlankId(s.nisn) && String(s.nisn).trim() === nisnExcel) ||
                    (s.nama.toLowerCase() === namaExcel.toLowerCase() && (!kelasExcel || s.kelas === kelasExcel))
                );
                if (!siswa) continue;

                let nilaiObj = db.nilai.find(n => isNilaiMatchSiswa(n, siswa));
                if (!nilaiObj) {
                    nilaiObj = {
                        nisn: getSiswaRelationKey(siswa),
                        siswaUid: siswa.uid,
                        mapel: {},
                        ekstra: [
                            { nama: 'Pramuka', predikat: 'A', ket: 'Sangat aktif dalam kegiatan kepramukaan' },
                            { nama: 'UKS / Dokter Cilik', predikat: 'B', ket: 'Menunjukkan kepedulian kebersihan yang baik' },
                            { nama: 'Olahraga / Seni', predikat: 'A', ket: 'Sangat berbakat dan rajin berlatih' }
                        ],
                        absensi: { sakit: '0', izin: '0', alpa: '0' },
                        catatan: 'Pertahankan prestasi belajar yang baik ini dan tingkatkan kedisiplinan.',
                        keputusan: 'Naik Kelas'
                    };
                    db.nilai.push(nilaiObj);
                }
                if (!nilaiObj.mapel) nilaiObj.mapel = {};

                const parseNum = (v) => (v !== "" && v !== null && !isNaN(v)) ? parseFloat(v) : "";
                const uh1 = parseNum(r[6]);
                const uh2 = parseNum(r[7]);
                const uh3 = parseNum(r[8]);
                const uts = parseNum(r[9]);
                const uas = parseNum(r[10]);
                let rata2 = parseNum(r[11]);

                const validNums = [uh1, uh2, uh3, uts, uas].filter(v => v !== "");
                if (validNums.length > 0) {
                    rata2 = Math.round(validNums.reduce((a, b) => a + b, 0) / validNums.length);
                }

                nilaiObj.mapel[mapelNama] = {
                    kkm: 70,
                    uh1, uh2, uh3, uts, uas,
                    nilai: rata2
                };
                updatedRows++;
            }

            saveDB('nilai');
            renderView();
            alert(`Berhasil mengimpor ${updatedRows} baris nilai mata pelajaran dari Excel!`);
        } catch (err) {
            console.error(err);
            alert("Gagal memproses file Excel nilai. Pastikan format kolom tidak diubah.");
        } finally {
            event.target.value = "";
        }
    };
    reader.readAsArrayBuffer(file);
}

// =========================================================================
// MODUL SPMB / PPDB ONLINE (PORTAL PUBLIK EKSKLUSIF & PANEL PANITIA ADMIN)
// =========================================================================

// Helper menghitung usia anak per tanggal patokan (misal 1 Juli)
function hitungUsiaSpmb(tglLahirStr, tglPatokanStr) {
    if (!tglLahirStr) return { tahun: 0, bulan: 0, hari: 0, label: '-', status: 'Data Belum Lengkap', badgeClass: 'bg-slate-800 text-slate-400' };
    const lahir = new Date(tglLahirStr);
    const patokan = new Date(tglPatokanStr || '2027-07-01');
    if (isNaN(lahir.getTime()) || isNaN(patokan.getTime())) {
        return { tahun: 0, bulan: 0, hari: 0, label: '-', status: 'Format Tanggal Tidak Valid', badgeClass: 'bg-slate-800 text-slate-400' };
    }

    let tahun = patokan.getFullYear() - lahir.getFullYear();
    let bulan = patokan.getMonth() - lahir.getMonth();
    let hari = patokan.getDate() - lahir.getDate();

    if (hari < 0) {
        bulan--;
        const prevMonth = new Date(patokan.getFullYear(), patokan.getMonth(), 0);
        hari += prevMonth.getDate();
    }
    if (bulan < 0) {
        tahun--;
        bulan += 12;
    }

    const label = `${tahun} Thn ${bulan} Bln`;
    if (tahun >= 7 && tahun <= 12) {
        return { tahun, bulan, hari, label, status: 'Prioritas Wajib (7-12 Thn)', badgeClass: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' };
    } else if (tahun === 6) {
        return { tahun, bulan, hari, label, status: 'Memenuhi Syarat (6 Thn)', badgeClass: 'bg-blue-500/20 text-blue-300 border border-blue-500/30' };
    } else if (tahun === 5 && bulan >= 6) {
        return { tahun, bulan, hari, label, status: 'Syarat Khusus / Rekomendasi (<6 Thn)', badgeClass: 'bg-amber-500/20 text-amber-300 border border-amber-500/30' };
    } else {
        return { tahun, bulan, hari, label, status: 'Belum Cukup Usia', badgeClass: 'bg-rose-500/20 text-rose-300 border border-rose-500/30' };
    }
}

// 1. MEMBUKA PORTAL PUBLIK SPMB (TERKUNCI HANYA MENU SPMB)
function openPublicSpmbPortal(npsnTarget) {
    isPublicSpmbMode = true;
    document.getElementById('login-modal')?.classList.add('hidden');
    document.getElementById('register-modal')?.classList.add('hidden');
    document.getElementById('main-app')?.classList.add('hidden');
    document.getElementById('spmb-public-view')?.classList.remove('hidden');

    const activeSchools = Object.keys(multiDb.schools || {}).filter(k => multiDb.schools[k]?.status !== 'pending');
    if (npsnTarget && multiDb.schools[npsnTarget]) {
        publicSpmbNpsn = npsnTarget;
    } else if (activeSchools.length === 1) {
        publicSpmbNpsn = activeSchools[0];
    } else if (!publicSpmbNpsn && activeSchools.length > 0) {
        publicSpmbNpsn = activeSchools[0];
    }

    renderPublicSpmbPortal();
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function exitPublicSpmbPortal() {
    isPublicSpmbMode = false;
    publicSpmbNpsn = null;
    if (window.location.search.includes('spmb') || window.location.search.includes('ppdb')) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    document.getElementById('spmb-public-view')?.classList.add('hidden');
    checkAuth();
}

function selectPublicSpmbSchool(npsn) {
    if (!npsn || !multiDb.schools[npsn]) return;
    publicSpmbNpsn = npsn;
    renderPublicSpmbPortal();
}

function switchPublicSpmbTab(tabName) {
    publicSpmbTab = tabName;
    ['info', 'daftar', 'cek'].forEach(t => {
        const btn = document.getElementById(`btn-pub-tab-${t}`);
        if (!btn) return;
        if (t === tabName) {
            btn.className = 'pub-spmb-tab py-2.5 px-3 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-md flex items-center justify-center gap-1.5 transition-all';
        } else {
            btn.className = 'pub-spmb-tab py-2.5 px-3 rounded-xl text-xs font-bold text-slate-400 hover:text-white flex items-center justify-center gap-1.5 transition-all';
        }
    });
    renderPublicSpmbContent();
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderPublicSpmbPortal() {
    const schools = multiDb.schools || {};
    const activeKeys = Object.keys(schools).filter(k => schools[k]?.status !== 'pending');

    const selectEl = document.getElementById('pub-spmb-select-npsn');
    if (selectEl) {
        selectEl.innerHTML = activeKeys.map(k => {
            const sc = schools[k];
            return `<option value="${k}" ${k === publicSpmbNpsn ? 'selected' : ''}>${sc.sekolah?.namaSekolah || k} (NPSN: ${k})</option>`;
        }).join('');
    }

    const selectorCard = document.getElementById('pub-spmb-school-selector');
    const urlParams = new URLSearchParams(window.location.search);
    if (selectorCard && urlParams.get('spmb') && schools[urlParams.get('spmb')]) {
        selectorCard.classList.add('hidden');
    } else if (selectorCard) {
        selectorCard.classList.remove('hidden');
    }

    const sc = publicSpmbNpsn ? normalizeSchoolData(schools[publicSpmbNpsn], publicSpmbNpsn) : null;
    const elLogo = document.getElementById('pub-spmb-logo');
    const elNama = document.getElementById('pub-spmb-nama-sekolah');
    const elAlamat = document.getElementById('pub-spmb-alamat-sekolah');

    if (sc) {
        if (elLogo) {
            elLogo.src = sc.sekolah.logoUrl || 'assets/img/logo-tutwuri.png';
            elLogo.style.display = 'block';
        }
        if (elNama) elNama.innerText = sc.sekolah.namaSekolah;
        if (elAlamat) elAlamat.innerText = `${sc.sekolah.alamat} • NPSN: ${publicSpmbNpsn} • Tahun Ajaran ${sc.sekolah.tahunAjaran}`;
    }

    renderPublicSpmbContent();
}

function renderPublicSpmbContent() {
    const container = document.getElementById('pub-spmb-content');
    if (!container) return;

    const sc = publicSpmbNpsn ? multiDb.schools[publicSpmbNpsn] : null;
    if (!sc) {
        container.innerHTML = `<div class="glass-card p-6 rounded-2xl border border-slate-800 text-center text-xs text-slate-400">Belum ada satuan pendidikan aktif yang tersedia untuk SPMB.</div>`;
        return;
    }

    const cfg = sc.spmbConfig || { isOpen: true, kuota: 28, tanggalPatokan: '2027-07-01', waPanitia: OWNER_WA_NUMBER, infoSyarat: '' };
    const pendaftarList = toCleanArray(sc.pendaftar);
    const diterimaCount = pendaftarList.filter(p => p.status === 'Diterima').length;
    const sisaKuota = Math.max(0, (parseInt(cfg.kuota) || 28) - diterimaCount);

    if (publicSpmbTab === 'info') {
        const waNum = String(cfg.waPanitia || OWNER_WA_NUMBER).replace(/[^0-9]/g, '');
        const waText = encodeURIComponent(`Halo Panitia SPMB ${sc.sekolah.namaSekolah}, saya ingin bertanya mengenai pendaftaran murid baru.`);

        container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="glass-card p-5 rounded-2xl border ${cfg.isOpen ? 'border-emerald-500/40 bg-emerald-500/5' : 'border-rose-500/40 bg-rose-500/5'}">
                    <p class="text-xs text-slate-400">Status Pendaftaran</p>
                    <p class="text-xl font-black mt-1 ${cfg.isOpen ? 'text-emerald-400' : 'text-rose-400'}">${cfg.isOpen ? 'DIBUKA' : 'DITUTUP'}</p>
                    <p class="text-[11px] text-slate-400 mt-1">Tahun Ajaran ${sc.sekolah.tahunAjaran}</p>
                </div>
                <div class="glass-card p-5 rounded-2xl border border-blue-500/30 bg-blue-500/5">
                    <p class="text-xs text-slate-400">Daya Tampung / Sisa Kuota</p>
                    <p class="text-xl font-black text-blue-400 mt-1">${sisaKuota} <span class="text-xs font-normal text-slate-400">/ ${cfg.kuota} Kursi</span></p>
                    <p class="text-[11px] text-slate-400 mt-1">Total Pendaftar Masuk: ${pendaftarList.length} Calon Siswa</p>
                </div>
                <div class="glass-card p-5 rounded-2xl border border-slate-800 flex flex-col justify-between">
                    <div>
                        <p class="text-xs text-slate-400">Bantuan Panitia SPMB</p>
                        <p class="text-sm font-bold text-white mt-1">Hubungi Operator Sekolah</p>
                    </div>
                    <a href="https://wa.me/${waNum}?text=${waText}" target="_blank" class="mt-3 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl text-center inline-flex items-center justify-center gap-1.5">
                        <i data-lucide="message-circle" class="w-4 h-4"></i> Chat WhatsApp Panitia
                    </a>
                </div>
            </div>

            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
                <h3 class="text-sm font-bold text-white uppercase flex items-center gap-2">
                    <i data-lucide="clipboard-list" class="w-4 h-4 text-emerald-400"></i> Ketentuan &amp; Persyaratan Pendaftaran
                </h3>
                <p class="text-xs text-slate-300 leading-relaxed bg-slate-900/70 p-4 rounded-xl border border-slate-800">
                    ${cfg.infoSyarat || 'Silakan mengisi formulir pendaftaran online secara lengkap dan benar.'}
                </p>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <div class="font-bold text-emerald-400 mb-1">1. Jalur Domisili (Zonasi)</div>
                        <p class="text-slate-400 text-[11px]">Diperuntukkan bagi calon peserta didik yang berdomisili di dalam wilayah zonasi sekolah sesuai Kartu Keluarga.</p>
                    </div>
                    <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <div class="font-bold text-blue-400 mb-1">2. Jalur Afirmasi</div>
                        <p class="text-slate-400 text-[11px]">Diperuntukkan bagi calon peserta didik dari keluarga ekonomi tidak mampu (KIP/PKH) dan penyandang disabilitas.</p>
                    </div>
                    <div class="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                        <div class="font-bold text-amber-400 mb-1">3. Jalur Mutasi Orang Tua</div>
                        <p class="text-slate-400 text-[11px]">Diperuntukkan bagi calon peserta didik yang mengikuti perpindahan tugas orang tua/wali dibuktikan surat penugasan.</p>
                    </div>
                </div>
                ${cfg.isOpen ? `
                    <div class="pt-2 text-right">
                        <button type="button" onclick="switchPublicSpmbTab('daftar')" class="px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold rounded-xl shadow-lg shadow-emerald-600/20 inline-flex items-center gap-2">
                            Lanjut Isi Formulir Pendaftaran <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    } else if (publicSpmbTab === 'daftar') {
        if (!cfg.isOpen) {
            container.innerHTML = `
                <div class="glass-card p-8 rounded-2xl border border-rose-500/40 bg-rose-500/5 text-center space-y-3">
                    <h3 class="text-base font-extrabold text-rose-400 uppercase">Pendaftaran SPMB Sudah Ditutup</h3>
                    <p class="text-xs text-slate-300">Mohon maaf, masa pendaftaran murid baru pada ${sc.sekolah.namaSekolah} saat ini sedang ditutup.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-5">
                <div class="border-b border-slate-800 pb-3">
                    <h3 class="text-base font-bold text-white uppercase">Formulir Pendaftaran Murid Baru (Kelas I)</h3>
                    <p class="text-xs text-slate-400">Lengkapi biodata calon peserta didik sesuai Akta Kelahiran &amp; Kartu Keluarga (KK)</p>
                </div>

                <form onsubmit="submitPublicSpmbForm(event)" class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Jalur Pendaftaran *</label>
                        <select id="pub-f-jalur" required class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold">
                            <option value="Domisili (Zonasi)">Jalur Domisili (Zonasi)</option>
                            <option value="Afirmasi">Jalur Afirmasi (KIP / PKH / Disabilitas)</option>
                            <option value="Mutasi Orang Tua">Jalur Perpindahan Tugas Orang Tua (Mutasi)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">NIK Calon Peserta Didik (16 Digit) *</label>
                        <input type="text" id="pub-f-nik" required maxlength="16" placeholder="Contoh: 5302011205200001" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Nama Lengkap Calon Peserta Didik *</label>
                        <input type="text" id="pub-f-nama" required placeholder="Sesuai Akta Kelahiran" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold uppercase">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Jenis Kelamin *</label>
                        <select id="pub-f-jk" required class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                            <option value="Laki-Laki">Laki-Laki</option>
                            <option value="Perempuan">Perempuan</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Tempat Lahir *</label>
                        <input type="text" id="pub-f-tempat-lahir" required placeholder="Contoh: Soe" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Tanggal Lahir *</label>
                        <input type="date" id="pub-f-tgl-lahir" required onchange="previewPublicUsia()" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                        <div id="pub-usia-preview" class="mt-1.5 text-[11px] text-slate-400"></div>
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Agama *</label>
                        <select id="pub-f-agama" required class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                            <option value="Kristen Protestan">Kristen Protestan</option>
                            <option value="Katolik">Katolik</option>
                            <option value="Islam">Islam</option>
                            <option value="Hindu">Hindu</option>
                            <option value="Buddha">Buddha</option>
                            <option value="Konghucu">Konghucu</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Asal TK / PAUD (Jika Ada)</label>
                        <input type="text" id="pub-f-tk" placeholder="Contoh: TK Negeri Pembina / Tidak Sekolah TK" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div class="md:col-span-2">
                        <label class="block text-slate-300 font-semibold mb-1">Alamat Domisili Sesuai Kartu Keluarga (KK) *</label>
                        <input type="text" id="pub-f-alamat" required placeholder="Nama Jalan, RT/RW, Desa/Kelurahan, Kecamatan" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Nama Ayah Kandung *</label>
                        <input type="text" id="pub-f-ayah" required class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Nama Ibu Kandung *</label>
                        <input type="text" id="pub-f-ibu" required class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Pekerjaan Ayah / Ibu</label>
                        <input type="text" id="pub-f-pekerjaan" placeholder="Contoh: Petani / Wiraswasta / PNS" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-300 font-semibold mb-1">Nomor WhatsApp Orang Tua / Wali (Aktif) *</label>
                        <input type="text" id="pub-f-hp" required placeholder="Contoh: 081234567890" class="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold">
                    </div>

                    <div class="md:col-span-2 pt-3 border-t border-slate-800 flex justify-end">
                        <button type="submit" class="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-xl shadow-lg shadow-emerald-600/25 inline-flex items-center gap-2">
                            <i data-lucide="send" class="w-4 h-4"></i> Kirim Formulir Pendaftaran SPMB
                        </button>
                    </div>
                </form>
            </div>
        `;
    } else if (publicSpmbTab === 'cek') {
        container.innerHTML = `
            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-5">
                <div class="border-b border-slate-800 pb-3">
                    <h3 class="text-base font-bold text-white uppercase">Cek Status Seleksi &amp; Cetak Bukti Pendaftaran</h3>
                    <p class="text-xs text-slate-400">Masukkan Nomor Registrasi (Contoh: SPMB-2027-001) atau NIK Calon Siswa (16 Digit)</p>
                </div>

                <form onsubmit="handleCekStatusSpmb(event)" class="flex flex-col sm:flex-row gap-3 text-xs">
                    <input type="text" id="cek-spmb-query" required placeholder="Ketik Nomor Registrasi atau NIK..." class="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold">
                    <button type="submit" class="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl inline-flex items-center justify-center gap-2">
                        <i data-lucide="search" class="w-4 h-4"></i> Cari Data Pendaftar
                    </button>
                </form>

                <div id="cek-spmb-result"></div>
            </div>
        `;
    }
}

function previewPublicUsia() {
    const tglLahir = document.getElementById('pub-f-tgl-lahir')?.value;
    const previewEl = document.getElementById('pub-usia-preview');
    if (!previewEl || !publicSpmbNpsn) return;

    const sc = multiDb.schools[publicSpmbNpsn];
    const patokan = sc?.spmbConfig?.tanggalPatokan || '2027-07-01';
    const usia = hitungUsiaSpmb(tglLahir, patokan);

    previewEl.innerHTML = `Usia per ${patokan}: <strong class="text-white">${usia.label}</strong> • <span class="px-2 py-0.5 rounded text-[10px] font-bold ${usia.badgeClass}">${usia.status}</span>`;
}

function submitPublicSpmbForm(e) {
    e.preventDefault();
    if (!publicSpmbNpsn || !multiDb.schools[publicSpmbNpsn]) return;

    const sc = multiDb.schools[publicSpmbNpsn];
    if (!Array.isArray(sc.pendaftar)) sc.pendaftar = [];

    const nik = document.getElementById('pub-f-nik').value.trim();
    const nama = document.getElementById('pub-f-nama').value.trim().toUpperCase();
    const tglLahir = document.getElementById('pub-f-tgl-lahir').value;
    const tempatLahir = document.getElementById('pub-f-tempat-lahir').value.trim();

    if (sc.pendaftar.some(p => p.nik === nik)) {
        alert(`NIK ${nik} sudah terdaftar sebelumnya pada sekolah ini!\nSilakan buka tab "Cek Status / Cetak Bukti" untuk melihat kartu pendaftaran Anda.`);
        switchPublicSpmbTab('cek');
        const qInput = document.getElementById('cek-spmb-query');
        if (qInput) qInput.value = nik;
        return;
    }

    const noUrut = sc.pendaftar.length + 1;
    const tahunPrefix = new Date().getFullYear();
    const noReg = `SPMB-${tahunPrefix}-${String(noUrut).padStart(3, '0')}`;
    const tglLahirFmt = new Date(tglLahir).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });

    const newPendaftar = {
        noReg: noReg,
        tanggalDaftar: new Date().toLocaleDateString('id-ID'),
        jalur: document.getElementById('pub-f-jalur').value,
        nik: nik,
        nama: nama,
        jk: document.getElementById('pub-f-jk').value,
        tempatLahir: tempatLahir,
        tglLahir: tglLahir,
        ttl: `${tempatLahir}, ${tglLahirFmt}`,
        agama: document.getElementById('pub-f-agama').value,
        sekolahAsal: document.getElementById('pub-f-tk').value.trim() || '-',
        alamat: document.getElementById('pub-f-alamat').value.trim(),
        ayah: document.getElementById('pub-f-ayah').value.trim(),
        ibu: document.getElementById('pub-f-ibu').value.trim(),
        pekerjaanOrtu: document.getElementById('pub-f-pekerjaan').value.trim() || '-',
        hp: document.getElementById('pub-f-hp').value.trim(),
        status: 'Menunggu Verifikasi',
        sudahDimigrasi: false
    };

    sc.pendaftar.push(newPendaftar);
    saveDB('full');

    alert(
        `✅ PENDAFTARAN SPMB BERHASIL DIKIRIM!\n\n` +
        `• Nomor Registrasi: ${noReg}\n` +
        `• Nama Calon Siswa: ${nama}\n` +
        `• Sekolah Tujuan: ${sc.sekolah.namaSekolah}\n\n` +
        `Simpan Nomor Registrasi Anda untuk mengecek status seleksi dan mencetak Bukti Pendaftaran.`
    );

    switchPublicSpmbTab('cek');
    const qInput = document.getElementById('cek-spmb-query');
    if (qInput) qInput.value = noReg;
    renderCekStatusCard(newPendaftar);
}

function handleCekStatusSpmb(e) {
    e.preventDefault();
    if (!publicSpmbNpsn || !multiDb.schools[publicSpmbNpsn]) return;
    const query = (document.getElementById('cek-spmb-query')?.value || '').trim().toLowerCase();
    const sc = multiDb.schools[publicSpmbNpsn];
    const pendaftarList = toCleanArray(sc.pendaftar);

    const found = pendaftarList.find(p =>
        String(p.noReg).toLowerCase() === query ||
        String(p.nik).toLowerCase() === query
    );

    const resBox = document.getElementById('cek-spmb-result');
    if (!resBox) return;

    if (!found) {
        resBox.innerHTML = `<div class="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">Data pendaftar dengan Nomor Registrasi / NIK tersebut tidak ditemukan di ${sc.sekolah.namaSekolah}.</div>`;
        return;
    }

    renderCekStatusCard(found);
}

function renderCekStatusCard(p) {
    const resBox = document.getElementById('cek-spmb-result');
    if (!resBox || !publicSpmbNpsn) return;
    const sc = multiDb.schools[publicSpmbNpsn];
    const usia = hitungUsiaSpmb(p.tglLahir, sc?.spmbConfig?.tanggalPatokan || '2027-07-01');

    const statusColor = p.status === 'Diterima'
        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
        : p.status === 'Tidak Diterima'
            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
            : 'bg-amber-500/20 text-amber-300 border-amber-500/40';

    resBox.innerHTML = `
        <div class="p-5 rounded-2xl bg-slate-900/90 border border-slate-700 space-y-4 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                    <span class="text-[11px] text-slate-400">Nomor Registrasi:</span>
                    <div class="text-base font-black text-emerald-400 font-mono">${p.noReg}</div>
                </div>
                <span class="px-3 py-1.5 rounded-full font-extrabold border ${statusColor}">${p.status.toUpperCase()}</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div><span class="text-slate-400">Nama Calon Siswa:</span> <p class="font-bold text-white">${p.nama}</p></div>
                <div><span class="text-slate-400">NIK:</span> <p class="font-bold text-white">${p.nik}</p></div>
                <div><span class="text-slate-400">Tempat, Tanggal Lahir:</span> <p class="font-bold text-white">${p.ttl} (${usia.label})</p></div>
                <div><span class="text-slate-400">Jalur Pendaftaran:</span> <p class="font-bold text-blue-300">${p.jalur}</p></div>
                <div><span class="text-slate-400">Nama Orang Tua:</span> <p class="font-bold text-white">${p.ayah} &amp; ${p.ibu}</p></div>
                <div><span class="text-slate-400">Alamat Domisili:</span> <p class="font-bold text-white">${p.alamat}</p></div>
            </div>

            <div class="pt-3 border-t border-slate-800 flex flex-wrap justify-end gap-2">
                <button type="button" onclick="printBuktiSpmbF4('${publicSpmbNpsn}', '${p.noReg}')" class="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl inline-flex items-center gap-1.5">
                    <i data-lucide="printer" class="w-4 h-4"></i> Cetak Bukti / Surat Hasil (F4)
                </button>
            </div>
        </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// 2. PANEL PANITIA SPMB DI AKUN ADMIN SEKOLAH
function initAdminSpmbData() {
    if (!db) return;
    if (!db.spmbConfig) {
        db.spmbConfig = {
            isOpen: true,
            kuota: 28,
            tanggalPatokan: '2027-07-01',
            waPanitia: db.waOperator !== '-' ? db.waOperator : OWNER_WA_NUMBER,
            infoSyarat: 'Pendaftaran Murid Baru Kelas I dibuka secara online. Siapkan Akta Kelahiran, Kartu Keluarga (KK), dan Ijazah/Surat Keterangan TK.'
        };
    }
    if (!Array.isArray(db.pendaftar)) db.pendaftar = [];

    const cfg = db.spmbConfig;
    const elOpen = document.getElementById('cfg-spmb-open');
    const elKuota = document.getElementById('cfg-spmb-kuota');
    const elPatokan = document.getElementById('cfg-spmb-patokan');
    const elWa = document.getElementById('cfg-spmb-wa');
    const elInfo = document.getElementById('cfg-spmb-info');
    const elBadge = document.getElementById('spmb-status-badge');

    if (elOpen) elOpen.value = String(cfg.isOpen !== false);
    if (elKuota) elKuota.value = cfg.kuota || 28;
    if (elPatokan) elPatokan.value = cfg.tanggalPatokan || '2027-07-01';
    if (elWa) elWa.value = cfg.waPanitia || '';
    if (elInfo) elInfo.value = cfg.infoSyarat || '';

    if (elBadge) {
        elBadge.innerText = cfg.isOpen !== false ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup';
        elBadge.className = cfg.isOpen !== false
            ? 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            : 'px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30';
    }

    const total = db.pendaftar.length;
    const pending = db.pendaftar.filter(p => p.status === 'Menunggu Verifikasi').length;
    const diterima = db.pendaftar.filter(p => p.status === 'Diterima').length;
    const sisaKuota = Math.max(0, (parseInt(cfg.kuota) || 28) - diterima);

    if (document.getElementById('spmb-stat-total')) document.getElementById('spmb-stat-total').innerText = total;
    if (document.getElementById('spmb-stat-pending')) document.getElementById('spmb-stat-pending').innerText = pending;
    if (document.getElementById('spmb-stat-diterima')) document.getElementById('spmb-stat-diterima').innerText = diterima;
    if (document.getElementById('spmb-stat-kuota')) document.getElementById('spmb-stat-kuota').innerText = sisaKuota;

    renderAdminSpmbTable();
}

function saveSpmbConfig(e) {
    e.preventDefault();
    if (!db) return;
    db.spmbConfig = {
        isOpen: document.getElementById('cfg-spmb-open')?.value === 'true',
        kuota: parseInt(document.getElementById('cfg-spmb-kuota')?.value || '28') || 28,
        tanggalPatokan: document.getElementById('cfg-spmb-patokan')?.value || '2027-07-01',
        waPanitia: document.getElementById('cfg-spmb-wa')?.value.trim() || '',
        infoSyarat: document.getElementById('cfg-spmb-info')?.value.trim() || ''
    };
    saveDB('full');
    initAdminSpmbData();
    alert("Pengaturan Portal SPMB Sekolah berhasil disimpan!");
}

function copyPublicSpmbLink() {
    if (!currentNpsn) return;
    const baseUrl = window.location.origin + window.location.pathname;
    const spmbUrl = `${baseUrl}?spmb=${currentNpsn}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(spmbUrl).then(() => {
            alert(
                `✅ Link Portal SPMB Khusus ${db.sekolah.namaSekolah} berhasil disalin!\n\n` +
                `${spmbUrl}\n\n` +
                `Bagikan link ini ke grup WhatsApp Orang Tua / Masyarakat. Masyarakat yang membuka link ini hanya akan mengakses menu SPMB dan tidak dapat masuk ke sistem Rapor.`
            );
        });
    } else {
        prompt("Salin link pendaftaran SPMB sekolah Anda di bawah ini:", spmbUrl);
    }
}

function renderAdminSpmbTable() {
    const tbody = document.getElementById('table-body-spmb');
    if (!tbody || !db) return;

    const filterStatus = document.getElementById('filter-spmb-status')?.value || 'SEMUA';
    const patokan = db.spmbConfig?.tanggalPatokan || '2027-07-01';
    const list = (db.pendaftar || []).filter(p => filterStatus === 'SEMUA' ? true : p.status === filterStatus);

    if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-slate-500">Belum ada data calon peserta didik untuk filter ini.</td></tr>`;
        return;
    }

    tbody.innerHTML = list.map(p => {
        const usia = hitungUsiaSpmb(p.tglLahir, patokan);
        const migratedBadge = p.sudahDimigrasi
            ? `<span class="mt-1 inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">Sudah Masuk Kelas I</span>`
            : '';

        return `
            <tr class="hover:bg-slate-900/40">
                <td class="p-3 font-mono font-bold text-emerald-400">
                    <div>${p.noReg}</div>
                    <div class="text-[10px] text-slate-500">${p.tanggalDaftar}</div>
                </td>
                <td class="p-3">
                    <div class="font-bold text-white">${p.nama}</div>
                    <div class="text-[11px] text-slate-400">NIK: ${p.nik} • ${p.jk}</div>
                    ${migratedBadge}
                </td>
                <td class="p-3">
                    <div class="font-bold text-white">${usia.label}</div>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${usia.badgeClass}">${usia.status}</span>
                </td>
                <td class="p-3">
                    <div class="font-semibold text-blue-300">${p.jalur}</div>
                    <div class="text-[11px] text-slate-400">Asal: ${p.sekolahAsal}</div>
                </td>
                <td class="p-3">
                    <div class="text-white">${p.ayah} / ${p.ibu}</div>
                    <div class="text-[11px] text-emerald-400">WA: ${p.hp}</div>
                </td>
                <td class="p-3 text-center">
                    <select onchange="updateStatusPendaftar('${p.noReg}', this.value)" class="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white">
                        <option value="Menunggu Verifikasi" ${p.status === 'Menunggu Verifikasi' ? 'selected' : ''}>Menunggu Verifikasi</option>
                        <option value="Diterima" ${p.status === 'Diterima' ? 'selected' : ''}>Diterima</option>
                        <option value="Cadangan" ${p.status === 'Cadangan' ? 'selected' : ''}>Cadangan</option>
                        <option value="Tidak Diterima" ${p.status === 'Tidak Diterima' ? 'selected' : ''}>Tidak Diterima</option>
                    </select>
                </td>
                <td class="p-3 text-center space-x-1.5">
                    <button type="button" onclick="printBuktiSpmbF4('${currentNpsn}', '${p.noReg}')" class="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded" title="Cetak Bukti / Surat Diterima">Cetak</button>
                    <button type="button" onclick="deletePendaftarSpmb('${p.noReg}')" class="px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white text-xs rounded" title="Hapus Pendaftar">Hapus</button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateStatusPendaftar(noReg, newStatus) {
    if (!db || !Array.isArray(db.pendaftar)) return;
    const p = db.pendaftar.find(x => x.noReg === noReg);
    if (!p) return;
    p.status = newStatus;
    saveDB('full');
    initAdminSpmbData();
}

function deletePendaftarSpmb(noReg) {
    if (!db || !Array.isArray(db.pendaftar)) return;
    const idx = db.pendaftar.findIndex(x => x.noReg === noReg);
    if (idx === -1) return;
    if (confirm(`Hapus permanen data pendaftar ${db.pendaftar[idx].nama} (${noReg})?`)) {
        db.pendaftar.splice(idx, 1);
        saveDB('full');
        initAdminSpmbData();
    }
}

// 3. MIGRASI OTOMATIS 1-KLIK PENDAFTAR "DITERIMA" KE KELAS I DATA INDUK RAPOR
function migrateSpmbToKelas1() {
    if (!db) return;
    if (!Array.isArray(db.pendaftar)) db.pendaftar = [];
    if (!Array.isArray(db.siswa)) db.siswa = [];

    const kandidat = db.pendaftar.filter(p => p.status === 'Diterima' && !p.sudahDimigrasi);
    if (kandidat.length === 0) {
        alert("Tidak ada pendaftar berstatus 'Diterima' yang belum dimasukkan ke Kelas I.");
        return;
    }

    if (!confirm(`Masukkan ${kandidat.length} calon peserta didik berstatus 'Diterima' ke Data Siswa Kelas I pada aplikasi Rapor?`)) {
        return;
    }

    const tglDiterima = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
    let masukCount = 0;

    kandidat.forEach((p, idx) => {
        const alreadyExists = db.siswa.some(s => s.kelas === 'I' && s.nama.toLowerCase() === p.nama.toLowerCase());
        if (!alreadyExists) {
            db.siswa.push({
                uid: `SIS-${currentNpsn}-I-${Date.now()}-${idx}`,
                noUrut: db.siswa.length + 1,
                kelas: 'I',
                nis: '-',
                nisn: '-',
                nama: p.nama,
                ttl: p.ttl,
                jk: p.jk,
                agama: p.agama,
                statusKeluarga: 'Anak Kandung',
                anakKe: 1,
                alamat: p.alamat,
                telp: p.hp,
                sekolahAsal: p.sekolahAsal,
                diterimaKelas: 'I',
                diterimaTanggal: tglDiterima,
                ayah: p.ayah,
                ibu: p.ibu,
                alamatOrangTua: p.alamat,
                pekerjaanAyah: p.pekerjaanOrtu || '-',
                pekerjaanIbu: '-',
                namaWali: '-',
                alamatWali: '-',
                pekerjaanWali: '-'
            });
            masukCount++;
        }
        p.sudahDimigrasi = true;
    });

    saveDB('full');
    initAdminSpmbData();
    alert(`✅ Migrasi Berhasil!\n\n${masukCount} murid baru telah otomatis terdaftar di Kelas I dan siap dikelola oleh Wali Kelas I maupun Admin Sekolah.`);
}

// 4. EKSPOR REKAP PENDAFTAR SPMB KE EXCEL
function exportSpmbExcel() {
    if (!db || !Array.isArray(db.pendaftar) || db.pendaftar.length === 0) {
        alert("Belum ada data pendaftar untuk diekspor.");
        return;
    }
    if (typeof XLSX === 'undefined') {
        alert("Pustaka Excel belum termuat.");
        return;
    }

    const patokan = db.spmbConfig?.tanggalPatokan || '2027-07-01';
    const headers = [
        "No", "No. Registrasi", "Tanggal Daftar", "Jalur", "NIK", "Nama Lengkap",
        "Jenis Kelamin", "Tempat, Tanggal Lahir", "Usia (Per 1 Juli)", "Agama",
        "Asal TK/PAUD", "Alamat Domisili", "Nama Ayah", "Nama Ibu", "No. HP/WA", "Status Seleksi"
    ];

    const rows = [headers];
    db.pendaftar.forEach((p, i) => {
        const usia = hitungUsiaSpmb(p.tglLahir, patokan);
        rows.push([
            i + 1, p.noReg, p.tanggalDaftar, p.jalur, p.nik, p.nama,
            p.jk, p.ttl, usia.label, p.agama,
            p.sekolahAsal, p.alamat, p.ayah, p.ibu, p.hp, p.status
        ]);
    });

    const ws = XLSX.utils.aoa_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Rekap SPMB");
    const namaSekolahClean = (db.sekolah.namaSekolah || 'SD').replace(/[^a-zA-Z0-9]/g, '_');
    XLSX.writeFile(wb, `REKAP_SPMB_${namaSekolahClean}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

// 5. CETAK BUKTI PENDAFTARAN / SURAT KETERANGAN DITERIMA (UKURAN F4)
function printBuktiSpmbF4(npsnTarget, noRegTarget) {
    const sc = multiDb.schools?.[npsnTarget];
    if (!sc) return alert("Data sekolah tidak ditemukan.");
    const p = toCleanArray(sc.pendaftar).find(x => x.noReg === noRegTarget);
    if (!p) return alert("Data pendaftar tidak ditemukan.");

    const sek = sc.sekolah;
    const usia = hitungUsiaSpmb(p.tglLahir, sc.spmbConfig?.tanggalPatokan || '2027-07-01');
    const logoSrc = new URL(sek.logoUrl || 'assets/img/logo-tutwuri.png', window.location.href).href;
    const isDiterima = p.status === 'Diterima';

    const win = window.open('', '_blank');
    if (!win) return alert("Pop-up cetak diblokir browser.");

    win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${isDiterima ? 'Surat Keterangan Diterima' : 'Bukti Pendaftaran SPMB'} - ${p.nama}</title>
            <style>
                @page { size: 215mm 330mm; margin: 15mm; }
                body { font-family: 'Times New Roman', serif; font-size: 11.5pt; line-height: 1.45; color: #000; }
                .kop { width: 100%; border-bottom: 3px double #000; padding-bottom: 8px; margin-bottom: 16px; }
                .judul { text-align: center; font-weight: bold; font-size: 13pt; text-transform: uppercase; text-decoration: underline; margin-bottom: 4px; }
                .subjudul { text-align: center; font-size: 11pt; margin-bottom: 18px; }
                table.bio { width: 100%; border-collapse: collapse; margin: 12px 0; }
                table.bio td { padding: 5px 6px; vertical-align: top; }
                .status-box { border: 2px solid #000; padding: 10px; text-align: center; font-weight: bold; font-size: 12pt; margin: 16px 0; background: #f8fafc; }
                .ttd { width: 100%; margin-top: 30px; text-align: center; }
            </style>
        </head>
        <body onload="window.print()">
            <table class="kop">
                <tr>
                    <td width="15%" style="text-align:center;"><img src="${logoSrc}" style="height:68px;" onerror="this.style.display='none'"></td>
                    <td style="text-align:center;">
                        <div style="font-size:12pt; font-weight:bold; text-transform:uppercase;">${sek.pemerintahYayasan}</div>
                        <div style="font-size:16pt; font-weight:bold; text-transform:uppercase;">${sek.namaSekolah}</div>
                        <div style="font-size:9.5pt;">${sek.alamat} • NPSN: ${npsnTarget} • ${sek.kodePosTelp}</div>
                    </td>
                    <td width="15%"></td>
                </tr>
            </table>

            <div class="judul">${isDiterima ? 'SURAT KETERANGAN DITERIMA PESERTA DIDIK BARU' : 'TANDA BUKTI PENDAFTARAN SPMB ONLINE'}</div>
            <div class="subjudul">Tahun Ajaran ${sek.tahunAjaran} • Nomor Registrasi: <strong>${p.noReg}</strong></div>

            <p>Panitia Sistem Penerimaan Murid Baru (SPMB) <strong>${sek.namaSekolah}</strong> menerangkan bahwa calon peserta didik di bawah ini:</p>

            <table class="bio">
                <tr><td width="32%">Nomor Registrasi</td><td width="3%">:</td><td><strong>${p.noReg}</strong></td></tr>
                <tr><td>NIK Calon Peserta Didik</td><td>:</td><td>${p.nik}</td></tr>
                <tr><td>Nama Lengkap</td><td>:</td><td><strong>${p.nama}</strong></td></tr>
                <tr><td>Jenis Kelamin</td><td>:</td><td>${p.jk}</td></tr>
                <tr><td>Tempat, Tanggal Lahir</td><td>:</td><td>${p.ttl} (Usia: ${usia.label})</td></tr>
                <tr><td>Agama</td><td>:</td><td>${p.agama}</td></tr>
                <tr><td>Jalur Pendaftaran</td><td>:</td><td><strong>${p.jalur}</strong></td></tr>
                <tr><td>Asal TK / PAUD</td><td>:</td><td>${p.sekolahAsal}</td></tr>
                <tr><td>Nama Orang Tua (Ayah / Ibu)</td><td>:</td><td>${p.ayah} / ${p.ibu}</td></tr>
                <tr><td>Alamat Domisili</td><td>:</td><td>${p.alamat}</td></tr>
                <tr><td>Nomor HP / WhatsApp</td><td>:</td><td>${p.hp}</td></tr>
            </table>

            <div class="status-box">
                STATUS SELEKSI SAAT INI : <span style="text-transform:uppercase;">${p.status}</span>
            </div>

            <p style="font-size:10.5pt;"><em>Catatan: Harap membawa bukti cetak ini beserta fotokopi Akta Kelahiran dan Kartu Keluarga (KK) saat melakukan daftar ulang di sekolah.</em></p>

            <table class="ttd">
                <tr>
                    <td width="50%">Orang Tua / Wali Calon Siswa,<br><br><br><br><strong><u>${p.ayah}</u></strong></td>
                    <td width="50%">${sek.tempatTanggalCetak}<br>Kepala Sekolah,<br><br><br><br><strong><u>${sek.kepsekNama}</u></strong><br>NIP. ${sek.kepsekNip}</td>
                </tr>
            </table>
        </body>
        </html>
    `);
    win.document.close();
}
