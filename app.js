// =====================================================================
    // 1. BASELINE & SIMULATION DATASETS
    // =====================================================================
    const TARGET_SCRAP = 1.20;

    const DATASETS = {
      baseline: [
        { date: '2026-11-02', machine: 'MC-01', shift: 'A', lot: 'LOT-ST41-01', actual: 750, scrap: 8, defect: 'OD_Undersize', coolant: 25.1, dt: 25, wi: 'WI-CNC-01 Rev.2' },
        { date: '2026-11-06', machine: 'MC-01', shift: 'B', lot: 'LOT-ST41-02', actual: 720, scrap: 12, defect: 'Length_Long', coolant: 25.5, dt: 40, wi: 'WI-CNC-01 Rev.2' },
        { date: '2026-11-10', machine: 'MC-01', shift: 'A', lot: 'LOT-ST41-03', actual: 750, scrap: 11, defect: 'Burr_Edge', coolant: 25.4, dt: 30, wi: 'WI-LOT-ST41 Rev.1' },
        { date: '2026-11-14', machine: 'MC-01', shift: 'B', lot: 'LOT-ST41-03', actual: 730, scrap: 14, defect: 'Length_Short', coolant: 25.8, dt: 35, wi: 'WI-LOT-ST41 Rev.1' },

        { date: '2026-11-02', machine: 'MC-02', shift: 'A', lot: 'LOT-ST41-01', actual: 760, scrap: 9, defect: 'OD_Oversize', coolant: 25.3, dt: 20, wi: 'WI-CNC-02 Rev.1' },
        { date: '2026-11-06', machine: 'MC-02', shift: 'B', lot: 'LOT-ST41-02', actual: 740, scrap: 13, defect: 'Surface_Roughness', coolant: 25.7, dt: 35, wi: 'WI-CNC-02 Rev.1' },
        { date: '2026-11-10', machine: 'MC-02', shift: 'A', lot: 'LOT-ST41-03', actual: 750, scrap: 11, defect: 'Burr_Edge', coolant: 25.6, dt: 30, wi: 'WI-LOT-ST41 Rev.1' },
        { date: '2026-11-14', machine: 'MC-02', shift: 'B', lot: 'LOT-ST41-03', actual: 730, scrap: 15, defect: 'Length_Short', coolant: 25.9, dt: 40, wi: 'WI-LOT-ST41 Rev.1' },

        { date: '2026-11-01', machine: 'MC-03', shift: 'A', lot: 'LOT-ST41-01', actual: 720, scrap: 32, defect: 'OD_Oversize', coolant: 29.1, dt: 110, wi: 'WI-CNC-03 Rev.2' },
        { date: '2026-11-04', machine: 'MC-03', shift: 'B', lot: 'LOT-ST41-02', actual: 690, scrap: 48, defect: 'OD_Oversize', coolant: 29.8, dt: 145, wi: 'WI-CNC-03 Rev.2' },
        { date: '2026-11-08', machine: 'MC-03', shift: 'A', lot: 'LOT-ST41-02', actual: 710, scrap: 36, defect: 'Surface_Roughness', coolant: 29.3, dt: 120, wi: 'WI-CNC-03 Rev.2' },
        { date: '2026-11-12', machine: 'MC-03', shift: 'B', lot: 'LOT-ST41-03', actual: 700, scrap: 49, defect: 'Surface_Roughness', coolant: 29.9, dt: 160, wi: 'WI-CNC-03 Rev.2' },

        { date: '2026-11-03', machine: 'MC-04', shift: 'A', lot: 'LOT-ST41-01', actual: 740, scrap: 9, defect: 'OD_Undersize', coolant: 25.4, dt: 25, wi: 'WI-CNC-04 Rev.1' },
        { date: '2026-11-07', machine: 'MC-04', shift: 'B', lot: 'LOT-ST41-02', actual: 730, scrap: 11, defect: 'Length_Long', coolant: 25.6, dt: 30, wi: 'WI-CNC-04 Rev.1' },
        { date: '2026-11-10', machine: 'MC-04', shift: 'A', lot: 'LOT-ST41-03', actual: 720, scrap: 31, defect: 'Burr_Edge', coolant: 26.2, dt: 85, wi: 'WI-CNC-04 Rev.1' },
        { date: '2026-11-14', machine: 'MC-04', shift: 'B', lot: 'LOT-ST41-03', actual: 710, scrap: 41, defect: 'OD_Oversize', coolant: 26.5, dt: 95, wi: 'WI-CNC-04 Rev.1' },

        { date: '2026-11-01', machine: 'MC-05', shift: 'A', lot: 'LOT-ST41-01', actual: 750, scrap: 7, defect: 'OD_Undersize', coolant: 24.9, dt: 20, wi: 'WI-CNC-05 Rev.1' },
        { date: '2026-11-05', machine: 'MC-05', shift: 'B', lot: 'LOT-ST41-02', actual: 730, scrap: 11, defect: 'Length_Long', coolant: 25.2, dt: 30, wi: 'WI-CNC-05 Rev.1' },
        { date: '2026-11-09', machine: 'MC-05', shift: 'A', lot: 'LOT-ST41-03', actual: 750, scrap: 10, defect: 'Burr_Edge', coolant: 25.1, dt: 35, wi: 'WI-LOT-ST41 Rev.1' },
        { date: '2026-11-13', machine: 'MC-05', shift: 'B', lot: 'LOT-ST41-03', actual: 730, scrap: 14, defect: 'Length_Short', coolant: 25.4, dt: 35, wi: 'WI-LOT-ST41 Rev.1' }
      ],
      spike_mc03: null, // generated from baseline with amplified MC-03 thermal spike
      lot_issue: null    // generated from baseline with amplified LOT-ST41-03 defects
    };

    DATASETS.spike_mc03 = DATASETS.baseline.map(r => r.machine === 'MC-03'
      ? { ...r, scrap: Math.round(r.scrap * 1.45), coolant: Number((r.coolant + 1.8).toFixed(1)), dt: r.dt + 45 }
      : r
    );
    DATASETS.lot_issue = DATASETS.baseline.map(r => r.lot === 'LOT-ST41-03'
      ? { ...r, scrap: Math.round(r.scrap * 1.6), defect: 'Burr_Edge', dt: r.dt + 25 }
      : r
    );

    const M41H_CARDS = [
      { key: 'Man', th: 'พนักงาน (Man)', icon: 'users', defaultWeight: 20, note: 'Shift B มีความแปรปรวนสูงกว่า Shift A; ตรวจการส่งมอบ Offset, ความถี่สุ่มวัด และ Standard Work' },
      { key: 'Machine', th: 'เครื่องจักร (Machine)', icon: 'cpu', defaultWeight: 30, note: 'MC-03 Coolant ~29.5°C เกิด Sensor_Alarm; MC-04 มี Drift ช่วงปลายงวด (ต้องเทียบกับปัจจัยอื่นเสมอ)' },
      { key: 'Material', th: 'วัตถุดิบ (Material)', icon: 'layers', defaultWeight: 20, note: 'LOT-ST41-03 สัมพันธ์กับ Burr_Edge & Length_Short; ตรวจ Cert, Hardness และ Bar-end tolerance' },
      { key: 'Method', th: 'วิธีการ (Method)', icon: 'book-open', defaultWeight: 12, note: 'เกณฑ์เปลี่ยน Insert, การชดเชย Offset และ WI Rev. บนหน้าเครื่องยังไม่เป็นมาตรฐานเดียวกัน' },
      { key: 'Measurement', th: 'การวัด/ทวนสอบ (Measurement)', icon: 'ruler', defaultWeight: 10, note: 'ตรวจ Gage R&R, Zero-point calibration และความสอดคล้องของจุดวัด OD/Length ก่อนโทษเครื่อง' },
      { key: 'Environment', th: 'สภาพแวดล้อม (Env.)', icon: 'thermometer', defaultWeight: 8, note: 'Ambient Temp, Chiller airflow และฝุ่นสะสมบริเวณจุดระบายความร้อนของสายการผลิต' }
    ];

    const DEFAULT_WI_AUDITS = {
      'WI-CNC-03': [
        { dim: 'Completeness', score: 2, status: 'ขาด Stop Criteria', gap: 'ไม่ระบุเกณฑ์หยุดเครื่องเมื่อ Coolant > 27°C' },
        { dim: 'Sequence & Ergonomics', score: 3, status: 'พอใช้', gap: 'จุดวัด OD อยู่คนละฝั่งกับแผงชดเชย Offset' },
        { dim: 'Visual / Poka-Yoke', score: 2, status: 'ขาดภาพอ้างอิง', gap: 'ไม่มีรูป Datum และจุดเช็ก Sensor Alarm' },
        { dim: 'Tool & Sensor Check', score: 2, status: 'ไม่ครบถี่', gap: 'ไม่ระบุรอบล้างไส้กรอง Chiller รายสัปดาห์' },
        { dim: 'Version Control', score: 3, status: 'ต้องตรวจบอร์ด', gap: 'พบ Rev. เก่าแขวนคู่กับ Rev.2 บนเครื่อง' }
      ],
      'WI-CNC-04': [
        { dim: 'Completeness', score: 3, status: 'บางส่วน', gap: 'ไม่มีเกณฑ์ตรวจ Runout หลังเปลี่ยน Holder' },
        { dim: 'Sequence & Ergonomics', score: 4, status: 'ดี', gap: 'ลำดับการตั้งศูนย์สอดคล้องกับหน้างาน' },
        { dim: 'Visual / Poka-Yoke', score: 3, status: 'พอใช้', gap: 'ควรเพิ่มภาพตัวอย่างขอบ Burr ที่ Reject' },
        { dim: 'Tool & Sensor Check', score: 2, status: 'ขาดเกณฑ์', gap: 'ไม่กำหนด % Tool Life สูงสุดก่อนเปลี่ยน' },
        { dim: 'Version Control', score: 4, status: 'ตรงระบบ', gap: 'เลข Rev. ตรงกันแต่ขาดวันทบทวน' }
      ],
      'WI-LOT-ST41': [
        { dim: 'Completeness', score: 2, status: 'ขาด Sampling', gap: 'ตรวจเฉพาะใบ Cert ไม่สุ่มวัด Steel Bar' },
        { dim: 'Sequence & Ergonomics', score: 3, status: 'พอใช้', gap: 'การย้าย Lot เข้าจุดพักยังรอ Forklift นาน' },
        { dim: 'Visual / Poka-Yoke', score: 2, status: 'ไม่มี Tag แยก', gap: 'สี Tag แยก Lot ไม่ชัดเจนในกะดึก' },
        { dim: 'Tool & Sensor Check', score: 3, status: 'พอใช้', gap: 'ขาดบันทึกค่าความแข็งก่อนปล่อย Lot' },
        { dim: 'Version Control', score: 3, status: 'รออัปเดต', gap: 'ต้องเพิ่มหัวข้อ Handover Checklist' }
      ]
    };

    const IE_TOOLS_DATA = [
      { group: 'Thermal / Drift', tool: 'Pareto, Stratification & Gage R&R', impact: 'High', effort: 'Medium', desc: 'แยก Variation ของเครื่องมือวัด (Gage R&R) และจัดกลุ่มตาม Lot/Shift ก่อนตีความ Drift ของ MC-03 และ MC-04' },
      { group: 'Thermal / Drift', tool: 'SPC / Control Chart (Xbar-R)', impact: 'High', effort: 'Medium', desc: 'ตั้ง Control Limit ของ Coolant Temp และมิติสำคัญเพื่อตรวจจับ Trend ก่อนเกิด Scrap เกิน 1.20%' },
      { group: 'Shift Gap', tool: 'Standard Work & Gemba Walk', impact: 'High', effort: 'Low', desc: 'ทำ Shift Handover Checklist บังคับส่งมอบค่า Offset, สภาพ Insert และความถี่สุ่มวัดระหว่าง Shift A กับ Shift B' },
      { group: 'Material Lot', tool: 'Poka-Yoke & Incoming Sampling', impact: 'High', effort: 'Medium', desc: 'แยก Lot/Supplier Tag ให้ชัดเจน กำหนด Incoming Sampling และเพิ่ม Bar-end cut-off margin ลด Burr_Edge' },
      { group: 'Changeover / DT', tool: 'SMED & Yamazumi Chart', impact: 'Medium', effort: 'Medium', desc: 'ย้ายงานเตรียม Tool/Gage/Lot ออกนอกเวลาหยุดเครื่อง (External Setup) ลด Minor Stop และ Sensor_Alarm' }
    ];

    const DEFAULT_RCA = [
      {
        id: 'r-1', issue: 'MC-03 OD_Oversize & Surface_Roughness', factor: 'Machine', type: 'Hypothesis (รอตรวจ Gemba)',
        evidence: 'Log 2026-11-12 Coolant 29.9°C, WI-CNC-03 Rev.2',
        w1: 'ขนาด OD โตเกิน USL และผิวหยาบ', w2: 'เกิด Thermal Drift ระหว่างเดินเครื่อง', w3: 'อุณหภูมิน้ำหล่อเย็นสูงเกิน 27°C',
        w4: 'Chiller ระบายความร้อนไม่ทัน', w5: 'สมมติฐาน: ไส้กรอง/คอยล์ Chiller อุดตัน (ต้องตรวจ PM Log)'
      }
    ];

    const DEFAULT_CAPA = [
      { id: 'CAPA-01', type: 'Containment', wiRev: 'WI-CNC-03 Rev.2', action: 'คัดแยกชิ้นงาน MC-03 ที่ Coolant > 27°C และตรวจ 100%', owner: 'QC Team', due: '2026-11-16', status: 'In Progress' },
      { id: 'CAPA-02', type: 'Corrective', wiRev: 'WI-CNC-03 Rev.3', action: 'ล้างแผงคอยล์ร้อน Chiller เปลี่ยนไส้กรอง และตั้ง Alarm เตือน 26.5°C', owner: 'PM Eng.', due: '2026-11-20', status: 'Open' },
      { id: 'CAPA-03', type: 'Preventive', wiRev: 'WI-LOT-ST41 Rev.2', action: 'เพิ่ม Shift Handover Checklist และ Incoming Bar Sampling มาตรฐาน', owner: 'IE / QA', due: '2026-11-24', status: 'Pending Verify' }
    ];

    // =====================================================================
    // 2. STATE & STORAGE
    // =====================================================================
    const KEYS = {
      rca: 'ie_suite_rca_v1',
      capa: 'ie_suite_capa_v1',
      post: 'ie_suite_post_v1',
      weights: 'ie_suite_weights_v1',
      w41h: 'ie_suite_w41h_v1',
      causes: 'ie_suite_fishbone_causes_v1',
      auth: 'ie_suite_auth_v1'
    };

    const DEFAULT_FISHBONE_CAUSES = {
      Man: [
        'พนักงานกะ B ส่งมอบค่า Tool Offset ไม่ครบตอนเปลี่ยนกะ',
        'ความถี่ในการสุ่มวัดชิ้นงาน (Sampling) ไม่สม่ำเสมอ',
        'พนักงานใหม่ยังขาดความชำนาญในการตั้งศูนย์ชิ้นงาน'
      ],
      Machine: [
        'อุณหภูมิน้ำหล่อเย็น (Coolant) ของ MC-03 สูงกว่า 27°C',
        'MC-04 เกิด Drift ช่วงวันที่ 8–14 พ.ย.',
        'เกิด Sensor_Alarm บ่อยระหว่างเดินเครื่องต่อเนื่อง'
      ],
      Material: [
        'LOT-ST41-03 พบ Burr_Edge และ Length_Short สูงผิดปกติ',
        'ยังไม่มีการสุ่มตรวจ Hardness ก่อนปล่อยเข้าไลน์'
      ],
      Method: [
        'เกณฑ์การเปลี่ยน Insert ไม่เป็นมาตรฐานเดียวกันระหว่างกะ',
        'WI บนหน้าเครื่องบางจุดยังไม่มีเกณฑ์หยุดเครื่อง (Stop Criteria)'
      ],
      Measurement: [
        'ยังไม่มีผลยืนยัน Gage R&R ของ Micrometer ประจำเครื่อง',
        'จุด Zero-point Calibration ไม่ได้บันทึกตอนเริ่มกะ'
      ],
      Environment: [
        'อุณหภูมิแวดล้อมหน้าเครื่องและระบบระบายอากาศรอบ Chiller',
        'ฝุ่นผงเหล็กสะสมบริเวณคอยล์ระบายความร้อน'
      ]
    };

    const DEFAULT_WEIGHTS = { Man: 20, Machine: 30, Material: 20, Method: 12, Measurement: 10, Environment: 8 };
    const DEFAULT_W41H = {
      what: 'OD_Oversize, Surface_Roughness, Burr_Edge และ Length_Short เกินเป้า 1.20%',
      where: 'MC-03 สูงสุด, MC-04 Drift หลัง 8 พ.ย., ลามไปจุดตรวจ QC & บาร์ LOT-ST41-03',
      when: '1–14 พ.ย. 2026 โดยเฉพาะ Shift B และช่วงท้ายของการเดินเครื่องต่อเนื่อง',
      who: 'Operator Shift A/B, Setup/PM Tech, QC Inspector, Material Handler, IE',
      howMuch: 'Scrap Rate สูงกว่า 1.20% พร้อม Downtime สะสมจาก Sensor_Alarm และ Tool Change'
    };

    let state = {
      modeLabel: 'Baseline 14d',
      dataset: [...DATASETS.baseline],
      rcaMode: 'fast',
      insights: [],
      activeFactor: 'Man',
      weights: JSON.parse(localStorage.getItem(KEYS.weights)) || { ...DEFAULT_WEIGHTS },
      w41h: JSON.parse(localStorage.getItem(KEYS.w41h)) || { ...DEFAULT_W41H },
      causes: JSON.parse(localStorage.getItem(KEYS.causes)) || JSON.parse(JSON.stringify(DEFAULT_FISHBONE_CAUSES)),
      rca: JSON.parse(localStorage.getItem(KEYS.rca)) || DEFAULT_RCA,
      capa: JSON.parse(localStorage.getItem(KEYS.capa)) || DEFAULT_CAPA,
      post: JSON.parse(localStorage.getItem(KEYS.post)) || []
    };

    let charts = {};

    function safeCreateIcons() {
      try {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
          lucide.createIcons();
        }
      } catch (e) {
        console.warn('lucide.createIcons:', e);
      }
    }

    function persist() {
      localStorage.setItem(KEYS.rca, JSON.stringify(state.rca));
      localStorage.setItem(KEYS.capa, JSON.stringify(state.capa));
      localStorage.setItem(KEYS.post, JSON.stringify(state.post));
      localStorage.setItem(KEYS.weights, JSON.stringify(state.weights));
      localStorage.setItem(KEYS.w41h, JSON.stringify(state.w41h));
      localStorage.setItem(KEYS.causes, JSON.stringify(state.causes));
    }

    function applyAuthUI() {
      const raw = sessionStorage.getItem(KEYS.auth);
      const loginEl = document.getElementById('loginScreen');
      const badgeEl = document.getElementById('userBadgeName');
      if (!raw) {
        if (loginEl) loginEl.classList.remove('hidden');
        return;
      }
      try {
        const user = JSON.parse(raw);
        if (loginEl) loginEl.classList.add('hidden');
        if (badgeEl) badgeEl.textContent = `${user.username} (${user.role})`;
        const vBy = document.getElementById('rcaVerifiedBy');
        if (vBy && !vBy.value) vBy.value = `${user.username} (${user.role})`;
      } catch (_e) {
        if (loginEl) loginEl.classList.remove('hidden');
      }
    }

    function handleLogin(e) {
      e.preventDefault();
      const username = document.getElementById('loginUser').value.trim();
      const password = document.getElementById('loginPass').value;
      const role = document.getElementById('loginRole').value;
      if (!username || !password) {
        toast('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน', 'warn');
        return;
      }
      sessionStorage.setItem(KEYS.auth, JSON.stringify({ username, role, loginAt: new Date().toISOString() }));
      applyAuthUI();
      safeCreateIcons();
      toast(`ยินดีต้อนรับ ${username} (${role})`, 'success');
    }

    function handleLogout() {
      sessionStorage.removeItem(KEYS.auth);
      applyAuthUI();
      toast('ออกจากระบบเรียบร้อย', 'info');
    }

    function toast(msg, type = 'success') {
      const colors = { success: 'bg-emerald-600', info: 'bg-steel-800', warn: 'bg-amber-600', error: 'bg-rose-600' };
      const el = document.createElement('div');
      el.className = `pointer-events-auto px-4 py-2.5 rounded-xl text-white text-xs font-medium shadow-lg ${colors[type] || colors.info}`;
      el.textContent = msg;
      document.getElementById('toastBox').appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 2500);
    }

    // Confirm Modal
    let confirmCb = null;
    function openConfirmModal(title, desc, cb) {
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmDesc').textContent = desc;
      confirmCb = cb;
      const m = document.getElementById('confirmModal');
      m.classList.remove('hidden'); m.classList.add('flex');
    }
    function closeConfirmModal() {
      const m = document.getElementById('confirmModal');
      m.classList.add('hidden'); m.classList.remove('flex');
      confirmCb = null;
    }
    document.getElementById('confirmActionBtn').addEventListener('click', () => {
      if (confirmCb) confirmCb();
      closeConfirmModal();
    });

    function resetAllStorage() {
      Object.values(KEYS).forEach(k => localStorage.removeItem(k));
      state.rca = [...DEFAULT_RCA];
      state.capa = [...DEFAULT_CAPA];
      state.post = [];
      state.weights = { ...DEFAULT_WEIGHTS };
      state.w41h = { ...DEFAULT_W41H };
      state.causes = JSON.parse(JSON.stringify(DEFAULT_FISHBONE_CAUSES));
      state.dataset = [...DATASETS.baseline];
      state.modeLabel = 'Baseline 14d';
      renderAll();
      toast('รีเซ็ตข้อมูลทั้งหมดเรียบร้อย', 'info');
    }

    // =====================================================================
    // 3. NAVIGATION
    // =====================================================================
    const MOD_META = {
      intake: { t: 'Intake & Overview', s: 'นำเข้าข้อมูล Excel/CSV/จำลองการผลิต ตรวจความครบถ้วน และวิเคราะห์ Baseline' },
      rca: { t: '4W1H & Fishbone', s: 'กรอบ 4W1H (อัปเดตอัตโนมัติจากไฟล์), แผนภาพก้างปลา 6 ปัจจัย และ 5-Why พร้อมหลักฐาน' },
      tools: { t: 'IE Tools & CAPA', s: 'จับคู่เครื่องมือ IE ตามกลุ่มความสูญเสีย และติดตาม Containment/Corrective/Preventive' },
      post: { t: 'Post-Improvement Entry', s: 'บันทึกผลหลังปรับปรุง เทียบ Before/After และตรวจ Closure Gate' }
    };

    function switchMod(id) {
      document.querySelectorAll('.module-view').forEach(v => v.classList.add('hidden'));
      document.getElementById(`mod-${id}`).classList.remove('hidden');
      document.querySelectorAll('.nav-btn, .top-tab').forEach(b => {
        const active = b.dataset.mod === id;
        b.classList.toggle('active', active);
        if (b.classList.contains('nav-btn')) b.classList.toggle('text-slate-300', !active);
      });
      document.getElementById('modTitle').textContent = MOD_META[id].t;
      document.getElementById('modSub').textContent = MOD_META[id].s;
      toggleSidebar(false);
      renderModule(id);
    }

    document.querySelectorAll('.nav-btn, .top-tab').forEach(b => b.addEventListener('click', () => switchMod(b.dataset.mod)));

    function toggleSidebar(show) {
      document.getElementById('sidebar').classList.toggle('-translate-x-full', !show);
      document.getElementById('sbBackdrop').classList.toggle('hidden', !show);
    }

    function toggleDetail(id, btn) {
      const el = document.getElementById(id);
      if (!el) return;
      const isHidden = el.classList.toggle('hidden');
      if (btn) {
        const label = btn.textContent.replace(/^(ซ่อน|แสดง)/, isHidden ? 'แสดง' : 'ซ่อน');
        btn.textContent = label;
      }
    }

    function destroyChart(key) {
      if (charts[key]) { charts[key].destroy(); charts[key] = null; }
    }

    // =====================================================================
    // 4. MODULE 1: INTAKE & OVERVIEW
    // =====================================================================
    function getFilteredIntakeData() {
      const m = document.getElementById('fMachine').value;
      const s = document.getElementById('fShift').value;
      const l = document.getElementById('fLot').value;
      return state.dataset.filter(r =>
        (m === 'ALL' || r.machine === m) &&
        (s === 'ALL' || r.shift === s) &&
        (l === 'ALL' || r.lot === l)
      );
    }

    function autoPopulateRcaFromDataset(rows) {
      if (!rows || !rows.length) return;
      const total = rows.reduce((s, r) => s + r.actual, 0);
      const scrap = rows.reduce((s, r) => s + r.scrap, 0);
      const dt = rows.reduce((s, r) => s + r.dt, 0);
      const rate = total ? (scrap / total) * 100 : 0;

      const defCounts = {};
      rows.forEach(r => {
        if (r.defectBreakdown) {
          Object.entries(r.defectBreakdown).forEach(([k, v]) => { defCounts[k] = (defCounts[k] || 0) + Number(v || 0); });
        } else if (r.defect && r.defect !== 'None') {
          defCounts[r.defect] = (defCounts[r.defect] || 0) + r.scrap;
        }
      });
      const topDefs = Object.entries(defCounts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `${k} (${v})`).join(', ');

      const mStats = {};
      rows.forEach(r => {
        if (!mStats[r.machine]) mStats[r.machine] = { a: 0, s: 0 };
        mStats[r.machine].a += r.actual;
        mStats[r.machine].s += r.scrap;
      });
      const overTargetMachines = Object.entries(mStats)
        .map(([m, v]) => ({ m, pct: v.a ? (v.s / v.a) * 100 : 0 }))
        .sort((a, b) => b.pct - a.pct)
        .filter(x => x.pct > TARGET_SCRAP)
        .map(x => `${x.m} (${x.pct.toFixed(2)}%)`)
        .join(', ');

      const dates = rows.map(r => r.date).filter(Boolean).sort();
      const dateRange = dates.length ? `${dates[0]} ถึง ${dates[dates.length - 1]}` : '-';
      const sA = rows.filter(r => r.shift === 'A');
      const sB = rows.filter(r => r.shift === 'B');
      const rA = sA.reduce((s, r) => s + r.actual, 0) ? (sA.reduce((s, r) => s + r.scrap, 0) / sA.reduce((s, r) => s + r.actual, 0)) * 100 : 0;
      const rB = sB.reduce((s, r) => s + r.actual, 0) ? (sB.reduce((s, r) => s + r.scrap, 0) / sB.reduce((s, r) => s + r.actual, 0)) * 100 : 0;

      state.w41h = {
        what: `${topDefs || 'ของเสียรวม'} (เกินเป้า ${TARGET_SCRAP.toFixed(2)}%)`,
        where: overTargetMachines ? `เครื่องที่เกินเป้า: ${overTargetMachines}` : 'ทุกเครื่องจักรอยู่ในเกณฑ์เป้าหมาย',
        when: `ช่วงวันที่ ${dateRange} (Shift A: ${rA.toFixed(2)}% vs Shift B: ${rB.toFixed(2)}%)`,
        who: state.w41h?.who || DEFAULT_W41H.who,
        howMuch: `ยอดผลิตรวม ${total.toLocaleString()} ชิ้น | เสีย ${scrap.toLocaleString()} ชิ้น (${rate.toFixed(2)}%) | Downtime ${dt.toLocaleString()} นาที`
      };

      // Data-Driven Pareto 80/20 Insights & 6M Weight Suggestions
      const insights = [];
      const worstM = Object.entries(mStats)
        .map(([m, v]) => ({ m, pct: v.a ? (v.s / v.a) * 100 : 0, s: v.s }))
        .sort((a, b) => b.pct - a.pct)[0];
      const hotRows = rows.filter(r => r.coolant > 27);
      const hotScrap = hotRows.reduce((s, r) => s + r.scrap, 0);
      const hotShare = scrap ? (hotScrap / scrap) * 100 : 0;

      if (worstM && worstM.pct > TARGET_SCRAP) {
        insights.push({
          title: `เครื่อง ${worstM.m} วิกฤต (${worstM.pct.toFixed(2)}%)`,
          factor: hotShare > 25 ? 'Machine' : 'Method',
          evidence: `${worstM.m} เสีย ${worstM.s} ชิ้น | Coolant > 27°C คิดเป็น ${hotShare.toFixed(0)}% ของของเสียรวม`,
          action: `ตรวจระบบระบายความร้อน/Chiller และพารามิเตอร์ตัดเฉือนของ ${worstM.m}`
        });
      }
      if (Math.abs(rB - rA) > 0.3) {
        const worseShift = rB > rA ? 'Shift B' : 'Shift A';
        insights.push({
          title: `ช่องว่างระหว่างกะ (${worseShift} สูงกว่า)`,
          factor: 'Man',
          evidence: `Shift A: ${rA.toFixed(2)}% vs Shift B: ${rB.toFixed(2)}% (ต่าง ${Math.abs(rB - rA).toFixed(2)} pp)`,
          action: `ทำ Shift Handover Checklist ส่งมอบค่า Offset และความถี่สุ่มวัดระหว่างกะ`
        });
      }
      const lotStats = {};
      rows.forEach(r => {
        if (!lotStats[r.lot]) lotStats[r.lot] = { a: 0, s: 0 };
        lotStats[r.lot].a += r.actual;
        lotStats[r.lot].s += r.scrap;
      });
      const worstLot = Object.entries(lotStats)
        .map(([l, v]) => ({ l, pct: v.a ? (v.s / v.a) * 100 : 0, s: v.s }))
        .sort((a, b) => b.pct - a.pct)[0];
      if (worstLot && worstLot.pct > TARGET_SCRAP) {
        insights.push({
          title: `วัตถุดิบ ${worstLot.l} (${worstLot.pct.toFixed(2)}%)`,
          factor: 'Material',
          evidence: `${worstLot.l} เสีย ${worstLot.s} ชิ้น (สัมพันธ์กับ Burr_Edge / Length_Short)`,
          action: `เพิ่ม Incoming Sampling และตรวจ Hardness/ขนาดบาร์เหล็ก ${worstLot.l}`
        });
      }
      state.insights = insights;
      persist();
    }

    function setRcaMode(mode) {
      state.rcaMode = mode;
      const isDeep = mode === 'deep';
      const fields = document.getElementById('fiveWhyFields');
      const note = document.getElementById('fastTrackNote');
      const btnFast = document.getElementById('btnModeFast');
      const btnDeep = document.getElementById('btnModeDeep');
      if (fields) fields.classList.toggle('hidden', !isDeep);
      if (note) note.classList.toggle('hidden', isDeep);
      if (btnFast && btnDeep) {
        btnFast.className = !isDeep ? 'px-2.5 py-1 rounded-md bg-white text-steel-900 shadow-sm' : 'px-2.5 py-1 rounded-md text-slate-500';
        btnDeep.className = isDeep ? 'px-2.5 py-1 rounded-md bg-white text-steel-900 shadow-sm' : 'px-2.5 py-1 rounded-md text-slate-500';
      }
    }

    function fastTrackInsightToCapa(idx) {
      const ins = state.insights[idx];
      if (!ins) return;
      const nextId = `CAPA-${String(state.capa.length + 1).padStart(2, '0')}`;
      state.capa.unshift({
        id: nextId,
        type: 'Corrective',
        wiRev: `${ins.factor} (Auto-RCA)`,
        action: `[${ins.title}] ${ins.action}`,
        owner: document.getElementById('userBadgeName')?.textContent || 'IE Engineer',
        due: new Date().toISOString().slice(0, 10),
        status: 'Open'
      });
      persist();
      renderCAPA();
      toast(`ส่ง "${ins.title}" เข้า ${nextId} แบบ Fast-Track เรียบร้อย`);
    }

    function openInsightInFiveWhy(idx) {
      const ins = state.insights[idx];
      if (!ins) return;
      setRcaMode('deep');
      document.getElementById('rcaFactor').value = ins.factor;
      document.getElementById('rcaIssue').value = ins.title;
      document.getElementById('rcaEvidence').value = ins.evidence;
      document.getElementById('w1').value = ins.title;
      document.getElementById('rcaIssue').focus();
      toast('ดึงประเด็นวิกฤตเข้าฟอร์ม 5-Why แล้ว', 'info');
    }

    function sendFormToCapa() {
      const issue = document.getElementById('rcaIssue').value.trim();
      const factor = document.getElementById('rcaFactor').value;
      const evidence = document.getElementById('rcaEvidence').value.trim();
      if (!issue) {
        toast('กรุณากรอกประเด็นปัญหาก่อนส่งเข้า CAPA', 'warn');
        return;
      }
      const nextId = `CAPA-${String(state.capa.length + 1).padStart(2, '0')}`;
      state.capa.unshift({
        id: nextId,
        type: 'Corrective',
        wiRev: factor,
        action: `${issue}${evidence ? ` (Evidence: ${evidence})` : ''}`,
        owner: document.getElementById('rcaVerifiedBy').value.trim() || 'IE Engineer',
        due: new Date().toISOString().slice(0, 10),
        status: 'Open'
      });
      persist();
      renderCAPA();
      toast(`สร้าง ${nextId} จาก Fast-Track RCA เรียบร้อย`);
    }

    function loadSimulationMode(mode) {
      const labels = { baseline: 'Baseline 14d', spike_mc03: 'Thermal Spike (MC-03)', lot_issue: 'Lot Drift (ST41-03)' };
      state.dataset = [...(DATASETS[mode] || DATASETS.baseline)];
      state.modeLabel = labels[mode] || 'Baseline 14d';
      document.getElementById('sidebarDataMode').textContent = state.modeLabel;
      document.getElementById('intakeValidationBadge').textContent = `Validation: ผ่าน (${state.dataset.length} แถว, 0 Missing)`;
      autoPopulateRcaFromDataset(state.dataset);
      renderIntake();
      renderRCA();
      toast(`โหลดชุดข้อมูล: ${state.modeLabel}`, 'info');
    }

    function handleCSVUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const lines = ev.target.result.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
          if (lines.length < 2) throw new Error('ไฟล์ไม่มีข้อมูล');
          const parsed = lines.slice(1).map(line => {
            const cols = line.split(',').map(c => c.replace(/^"|"$/g, '').trim());
            return {
              date: cols[0] || '2026-11-01',
              machine: cols[1] || 'MC-01',
              shift: cols[2] || 'A',
              lot: cols[3] || 'LOT-ST41-01',
              actual: Number(cols[4]) || 0,
              scrap: Number(cols[5]) || 0,
              defect: cols[7] || cols[6] || 'OD_Oversize',
              coolant: Number(cols[8]) || 25.0,
              dt: Number(cols[9]) || 0,
              wi: cols[10] || 'WI-CNC-01'
            };
          }).filter(r => r.actual > 0);
          if (!parsed.length) throw new Error('ไม่พบแถวข้อมูลที่ถูกต้อง');
          state.dataset = parsed;
          state.modeLabel = 'Custom CSV';
          document.getElementById('sidebarDataMode').textContent = state.modeLabel;
          document.getElementById('intakeValidationBadge').textContent = `Validation: นำเข้า ${parsed.length} แถวเรียบร้อย`;
          renderIntake();
          toast(`นำเข้า ${file.name} (${parsed.length} แถว)`);
        } catch (err) {
          toast(`อ่านไฟล์ไม่สำเร็จ: ${err.message}`, 'error');
        }
        e.target.value = '';
      };
      reader.readAsText(file, 'utf-8');
    }

    function resetIntakeFilters() {
      document.getElementById('fMachine').value = 'ALL';
      document.getElementById('fShift').value = 'ALL';
      document.getElementById('fLot').value = 'ALL';
      renderIntake();
    }

    function toggleRawTable() {
      const wrap = document.getElementById('rawTableWrap');
      const hidden = wrap.classList.toggle('hidden');
      document.getElementById('rawToggleText').textContent = hidden ? 'แสดงตาราง' : 'ซ่อนตาราง';
    }

    function renderIntake() {
      const rows = getFilteredIntakeData();
      const total = rows.reduce((s, r) => s + r.actual, 0);
      const scrap = rows.reduce((s, r) => s + r.scrap, 0);
      const good = Math.max(0, total - scrap);
      const dt = rows.reduce((s, r) => s + r.dt, 0);
      const rate = total ? (scrap / total) * 100 : 0;
      const avgCoolant = rows.length ? rows.reduce((s, r) => s + r.coolant, 0) / rows.length : 0;

      const defCounts = {};
      rows.forEach(r => {
        if (r.defectBreakdown) {
          Object.entries(r.defectBreakdown).forEach(([dType, qty]) => {
            defCounts[dType] = (defCounts[dType] || 0) + Number(qty || 0);
          });
        } else {
          defCounts[r.defect] = (defCounts[r.defect] || 0) + r.scrap;
        }
      });
      const sortedDefs = Object.entries(defCounts).sort((a, b) => b[1] - a[1]);

      document.getElementById('kpiTotal').textContent = total.toLocaleString();
      document.getElementById('kpiGood').textContent = good.toLocaleString();
      document.getElementById('kpiScrap').textContent = scrap.toLocaleString();
      document.getElementById('kpiTopDefect').textContent = sortedDefs.length ? `Top: ${sortedDefs[0][0]} (${sortedDefs[0][1]})` : '-';
      document.getElementById('kpiRate').textContent = `${rate.toFixed(2)}%`;
      document.getElementById('kpiDowntime').textContent = dt.toLocaleString();
      document.getElementById('kpiCoolantAvg').textContent = `Avg Coolant: ${avgCoolant.toFixed(1)}°C`;

      const gapPill = document.getElementById('kpiGapPill');
      if (rate > TARGET_SCRAP) {
        gapPill.textContent = `+${(rate - TARGET_SCRAP).toFixed(2)} pp เหนือเป้า`;
        gapPill.className = 'inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 mt-0.5';
        document.getElementById('kpiRate').className = 'text-xl sm:text-2xl font-bold text-rose-600 mt-1';
      } else {
        gapPill.textContent = 'ผ่านเป้า ≤ 1.20%';
        gapPill.className = 'inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 mt-0.5';
        document.getElementById('kpiRate').className = 'text-xl sm:text-2xl font-bold text-emerald-600 mt-1';
      }

      // Machine Bar Chart
      try {
        destroyChart('mBar');
        const machines = ['MC-01', 'MC-02', 'MC-03', 'MC-04', 'MC-05'];
        const mRates = machines.map(m => {
          const sub = rows.filter(r => r.machine === m);
          const a = sub.reduce((s, r) => s + r.actual, 0);
          const sc = sub.reduce((s, r) => s + r.scrap, 0);
          return a ? Number(((sc / a) * 100).toFixed(2)) : 0;
        });
        charts.mBar = new Chart(document.getElementById('cMachineBar'), {
          type: 'bar',
          data: {
            labels: machines,
            datasets: [
              { label: 'Scrap Rate (%)', data: mRates, backgroundColor: mRates.map(v => v > TARGET_SCRAP ? '#E11D48' : '#2F5597'), borderRadius: 6 },
              { label: 'Target 1.20%', data: machines.map(() => TARGET_SCRAP), type: 'line', borderColor: '#16283E', borderDash: [5, 5], pointRadius: 0 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
        });

        // Pareto Chart
        destroyChart('pareto');
        const dLabels = sortedDefs.map(x => x[0]);
        const dVals = sortedDefs.map(x => x[1]);
        const dSum = dVals.reduce((a, b) => a + b, 0) || 1;
        let acc = 0;
        const dCum = dVals.map(v => { acc += v; return Number(((acc / dSum) * 100).toFixed(1)); });
        charts.pareto = new Chart(document.getElementById('cPareto'), {
          data: {
            labels: dLabels,
            datasets: [
              { type: 'bar', label: 'ชิ้นเสีย', data: dVals, backgroundColor: '#2F5597', borderRadius: 6, yAxisID: 'y' },
              { type: 'line', label: 'สะสม %', data: dCum, borderColor: '#E11D48', backgroundColor: '#E11D48', tension: 0.2, yAxisID: 'y1' }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { beginAtZero: true },
              y1: { beginAtZero: true, max: 100, position: 'right', grid: { drawOnChartArea: false } }
            }
          }
        });
      } catch (chartErr) {
        console.warn('Chart render error:', chartErr);
      }

      // Raw Table
      document.getElementById('rawCountBadge').textContent = `${rows.length} แถว`;
      document.getElementById('rawTableBody').innerHTML = rows.map(r => {
        const pct = r.actual ? (r.scrap / r.actual) * 100 : 0;
        return `<tr class="hover:bg-slate-50">
          <td class="px-3 py-2">${r.date}</td>
          <td class="px-3 py-2 font-semibold text-steel-800">${r.machine}</td>
          <td class="px-3 py-2">${r.shift}</td>
          <td class="px-3 py-2">${r.lot}</td>
          <td class="px-3 py-2 text-right">${r.actual}</td>
          <td class="px-3 py-2 text-right">${Math.max(0, r.actual - r.scrap)}</td>
          <td class="px-3 py-2 text-right font-semibold ${pct > TARGET_SCRAP ? 'text-rose-600' : ''}">${r.scrap}</td>
          <td class="px-3 py-2 text-right ${pct > TARGET_SCRAP ? 'text-rose-600 font-semibold' : 'text-emerald-600'}">${pct.toFixed(2)}%</td>
          <td class="px-3 py-2">${r.defect}</td>
          <td class="px-3 py-2 text-right ${r.coolant > 27 ? 'text-rose-600 font-semibold' : ''}">${r.coolant}</td>
          <td class="px-3 py-2 text-right">${r.dt}</td>
          <td class="px-3 py-2 text-steel-700">${r.wi}</td>
        </tr>`;
      }).join('');
    }

    // =====================================================================
    // 5. MODULE 2: 4W1H & FISHBONE
    // =====================================================================
    function hydrateW41hInputs() {
      const w = state.w41h || DEFAULT_W41H;
      const map = {
        w4What: w.what,
        w4Where: w.where,
        w4When: w.when,
        w4Who: w.who,
        w4HowMuch: w.howMuch
      };
      Object.entries(map).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val || '';
      });
    }

    function saveW41h() {
      state.w41h = {
        what: document.getElementById('w4What').value.trim(),
        where: document.getElementById('w4Where').value.trim(),
        when: document.getElementById('w4When').value.trim(),
        who: document.getElementById('w4Who').value.trim(),
        howMuch: document.getElementById('w4HowMuch').value.trim()
      };
      persist();
      toast('บันทึกข้อมูล 4W1H เรียบร้อย');
    }

    function selectFishbone(factor) {
      state.activeFactor = factor;
      renderRCA();
    }

    function updateFactorWeight(factor, val) {
      state.weights[factor] = Number(val) || 0;
      persist();
      renderRCA();
    }

    function addFishboneCause(e) {
      e.preventDefault();
      const input = document.getElementById('newCauseInput');
      const val = input.value.trim();
      if (!val) return;
      if (!state.causes[state.activeFactor]) state.causes[state.activeFactor] = [];
      state.causes[state.activeFactor].push(val);
      persist();
      renderRCA();
      toast(`เพิ่มสาเหตุย่อยในหมวด ${state.activeFactor} แล้ว`);
    }

    function deleteFishboneCause(factor, idx) {
      if (!state.causes[factor]) return;
      state.causes[factor].splice(idx, 1);
      persist();
      renderRCA();
      toast(`ลบสาเหตุย่อยจากหมวด ${factor} แล้ว`, 'warn');
    }

    function editFishboneCause(factor, idx) {
      const list = state.causes[factor];
      if (!list || !list[idx]) return;
      const itemEl = document.getElementById(`causeText-${factor}-${idx}`);
      if (!itemEl) return;
      const current = list[idx];
      itemEl.outerHTML = `
        <input id="causeEdit-${factor}-${idx}" type="text" value="${escapeXml(current)}"
          class="flex-1 px-2 py-1 rounded border border-steel-700 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-steel-700/30"
          onkeydown="if(event.key==='Enter'){saveFishboneCauseEdit('${factor}',${idx},this.value);}else if(event.key==='Escape'){renderRCA();}"
          onblur="saveFishboneCauseEdit('${factor}',${idx},this.value)" />
      `;
      const input = document.getElementById(`causeEdit-${factor}-${idx}`);
      if (input) { input.focus(); input.select(); }
    }

    function saveFishboneCauseEdit(factor, idx, newVal) {
      const trimmed = String(newVal || '').trim();
      if (trimmed && state.causes[factor] && state.causes[factor][idx] !== trimmed) {
        state.causes[factor][idx] = trimmed;
        persist();
        toast(`แก้ไขสาเหตุย่อยในหมวด ${factor} แล้ว`);
      }
      renderRCA();
    }

    function sendCauseToFiveWhy(factor, idx) {
      const txt = (state.causes[factor] || [])[idx];
      if (!txt) return;
      document.getElementById('rcaFactor').value = factor;
      document.getElementById('rcaIssue').value = `[${factor}] ${txt}`;
      document.getElementById('w1').value = txt;
      document.getElementById('rcaIssue').focus();
      toast(`ดึงข้อมูลไปใส่ฟอร์ม 5-Why แล้ว`, 'info');
    }

    function escapeXml(str) {
      return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function renderFishboneSubCausesSvg() {
      const layout = {
        Man:         { xBase: 210, xTop: 140, yTop: 56,  isTop: true,  color: '#2F5597' },
        Machine:     { xBase: 450, xTop: 380, yTop: 56,  isTop: true,  color: '#E11D48' },
        Material:    { xBase: 690, xTop: 620, yTop: 56,  isTop: true,  color: '#D97706' },
        Method:      { xBase: 210, xTop: 140, yTop: 364, isTop: false, color: '#0F766E' },
        Measurement: { xBase: 450, xTop: 380, yTop: 364, isTop: false, color: '#4338CA' },
        Environment: { xBase: 690, xTop: 620, yTop: 364, isTop: false, color: '#475569' }
      };
      const ySpine = 210;

      Object.entries(layout).forEach(([key, cfg]) => {
        const g = document.getElementById(`svgSub${key}`);
        if (!g) return;
        const list = state.causes[key] || [];
        const maxShow = 4;
        const shown = list.slice(0, maxShow);
        let html = '';

        shown.forEach((txt, i) => {
          const t = (i + 1) / (Math.min(list.length, maxShow) + 1);
          const x = cfg.xTop + (cfg.xBase - cfg.xTop) * t;
          const y = cfg.yTop + (ySpine - cfg.yTop) * t;
          const label = txt.length > 26 ? txt.slice(0, 25) + '…' : txt;
          html += `
            <line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - 18).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${cfg.color}" stroke-width="1.5" stroke-opacity="0.75" />
            <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="${cfg.color}" />
            <text x="${(x - 22).toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#1E293B" font-size="9.5" font-weight="500">${escapeXml(label)}</text>
          `;
        });

        if (list.length > maxShow) {
          const yMore = cfg.isTop ? ySpine - 14 : ySpine + 18;
          html += `<text x="${(cfg.xBase - 22).toFixed(1)}" y="${yMore}" text-anchor="end" fill="${cfg.color}" font-size="9" font-weight="700">+ อีก ${list.length - maxShow} สาเหตุ (คลิกเพื่อดู)</text>`;
        }
        g.innerHTML = html;
      });
    }

    function renderRCA() {
      hydrateW41hInputs();
      if (!state.insights || !state.insights.length) autoPopulateRcaFromDataset(state.dataset);
      const insGrid = document.getElementById('autoInsightsGrid');
      if (insGrid) {
        insGrid.innerHTML = state.insights.length ? state.insights.map((ins, idx) => `
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2.5">
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-1">
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-steel-800 text-white">${ins.factor}</span>
                <span class="text-[10px] font-semibold text-rose-600">Top Finding #${idx + 1}</span>
              </div>
              <h4 class="text-xs font-bold text-steel-900">${escapeXml(ins.title)}</h4>
              <p class="text-[11px] text-slate-600">${escapeXml(ins.evidence)}</p>
            </div>
            <div class="flex gap-1.5 pt-1">
              <button type="button" onclick="fastTrackInsightToCapa(${idx})" class="flex-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold">ส่งเข้า CAPA ทันที</button>
              <button type="button" onclick="openInsightInFiveWhy(${idx})" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-[11px] font-semibold">เจาะ 5-Why</button>
            </div>
          </div>
        `).join('') : '<p class="text-xs text-slate-500">ไม่พบความผิดปกติที่เกินเป้าหมาย 1.20%</p>';
      }
      const totalW = Object.values(state.weights).reduce((a, b) => a + Number(b || 0), 0) || 1;
      const machineShare = (Number(state.weights.Machine || 0) / totalW) * 100;
      const alertEl = document.getElementById('machineDominanceAlert');
      if (machineShare >= 75) {
        alertEl.textContent = `เตือน Bias: Machine สูงถึง ${machineShare.toFixed(0)}% (ควรตรวจ 5 ปัจจัยอื่นด้วย)`;
        alertEl.className = 'text-xs font-semibold px-3 py-1 rounded-full bg-rose-100 text-rose-800';
      } else {
        alertEl.textContent = `Multi-Factor Active (Machine ${machineShare.toFixed(0)}% / อื่นๆ ${(100 - machineShare).toFixed(0)}%)`;
        alertEl.className = 'text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800';
      }

      M41H_CARDS.forEach(c => {
        const pct = ((Number(state.weights[c.key] || 0) / totalW) * 100).toFixed(0);
        const lbl = document.getElementById(`svgLbl${c.key}`);
        if (lbl) lbl.textContent = `${c.key} (${pct}%)`;
      });

      renderFishboneSubCausesSvg();

      document.getElementById('fishboneWeightsGrid').innerHTML = M41H_CARDS.map(c => {
        const active = state.activeFactor === c.key;
        const w = Number(state.weights[c.key] || 0);
        const pct = ((w / totalW) * 100).toFixed(0);
        return `<div onclick="selectFishbone('${c.key}')" class="cursor-pointer p-3 rounded-xl border transition ${active ? 'border-steel-700 bg-steel-100 ring-2 ring-steel-700/25' : 'border-slate-200 bg-white hover:border-slate-300'}">
          <div class="flex items-center justify-between mb-1">
            <span class="text-xs font-bold text-steel-800 flex items-center gap-1"><i data-lucide="${c.icon}" class="w-3.5 h-3.5"></i>${c.key}</span>
            <span class="text-[11px] font-bold text-steel-700">${pct}%</span>
          </div>
          <input type="range" min="0" max="60" value="${w}" onclick="event.stopPropagation()" oninput="updateFactorWeight('${c.key}', this.value)" class="w-full accent-steel-700" />
        </div>`;
      }).join('');

      document.getElementById('fishboneBalanceNote').textContent = `ผลรวมน้ำหนักดิบ: ${totalW} (ไม่บังคับให้รวม 100% ที่ Machine) — คลิกก้างปลาเพื่อดูข้อสังเกต`;

      const cur = M41H_CARDS.find(c => c.key === state.activeFactor) || M41H_CARDS[0];
      const subCauses = state.causes[cur.key] || [];
      document.getElementById('m41hBox').innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-sm font-bold text-steel-800">${cur.th} — รายการสาเหตุย่อย (${subCauses.length} รายการ)</p>
            <p class="text-[11px] text-slate-600 mt-0.5">${cur.note}</p>
          </div>
          <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-steel-700/20 font-semibold text-steel-800">คลิกก้างปลาอื่นเพื่อสลับหมวด</span>
        </div>

        <form onsubmit="addFishboneCause(event)" class="flex flex-col sm:flex-row gap-2">
          <input id="newCauseInput" type="text" required placeholder="เพิ่มสาเหตุย่อยในหมวด ${cur.key} เช่น ${cur.key === 'Man' ? 'พนักงานลืมเช็ก Offset ก่อนเริ่มกะ' : 'ระบุรายละเอียดที่ต้องตรวจสอบ...'}" class="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-steel-700/30" />
          <button type="submit" class="px-4 py-2 rounded-lg bg-steel-800 hover:bg-steel-700 text-white text-xs font-semibold shrink-0 flex items-center justify-center gap-1.5">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> เพิ่มสาเหตุใน ${cur.key}
          </button>
        </form>

        <ul class="space-y-1.5">
          ${subCauses.length ? subCauses.map((txt, idx) => `
            <li class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-slate-200">
              <span id="causeText-${cur.key}-${idx}" class="text-xs text-slate-700 leading-snug"><strong class="text-steel-700">${idx + 1}.</strong> ${escapeXml(txt)}</span>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="editFishboneCause('${cur.key}', ${idx})" title="แก้ไขสาเหตุ" class="p-1 rounded text-steel-700 hover:bg-steel-100">
                  <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                </button>
                <button type="button" onclick="sendCauseToFiveWhy('${cur.key}', ${idx})" title="นำไปวิเคราะห์ 5-Why ต่อ" class="px-2 py-1 rounded bg-steel-100 hover:bg-steel-700 hover:text-white text-steel-800 text-[10px] font-semibold transition">
                  ส่งไป 5-Why
                </button>
                <button type="button" onclick="deleteFishboneCause('${cur.key}', ${idx})" title="ลบสาเหตุ" class="p-1 rounded text-rose-600 hover:bg-rose-50">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </li>
          `).join('') : '<li class="text-xs text-slate-400 italic py-2">ยังไม่มีสาเหตุย่อยในหมวดนี้ — พิมพ์ด้านบนเพื่อเพิ่มได้เลย</li>'}
        </ul>
      `;

      document.getElementById('rcaCount').textContent = `${state.rca.length} รายการ`;
      document.getElementById('rcaList').innerHTML = state.rca.map(r => `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-steel-800 text-white">${r.factor}</span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded ${r.type.includes('Fact') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'} ml-1">${r.type}</span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded ${(r.status==='Confirmed') ? 'bg-emerald-100 text-emerald-800' : (r.status==='Rejected' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-700')} ml-1">${r.status || 'Pending'}</span>
              <h4 class="text-xs font-bold text-steel-800 mt-1">${r.issue}</h4>
              <p class="text-[11px] text-slate-500">Evidence: ${r.evidence}</p>
              ${(r.verifiedBy || r.verifiedAt) ? `<p class="text-[10px] text-slate-400">Audit: ${r.verifiedBy || 'Engineer'} • ${r.verifiedAt || '-'}</p>` : ''}
            </div>
            <div class="flex gap-1">
              <button onclick="editRca('${r.id}')" class="p-1.5 rounded-lg text-steel-700 hover:bg-steel-100"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
              <button onclick="delRca('${r.id}')" class="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
            </div>
          </div>
          <div class="text-[11px] text-slate-700 border-t border-slate-200 pt-1.5 space-y-0.5">
            ${r.w1 ? `<p>W1: ${r.w1}${r.w2 ? ` &rarr; W2: ${r.w2}` : ''}${r.w3 ? ` &rarr; W3: ${r.w3}` : ''}</p>` : '<p class="text-emerald-700 font-medium">Fast-Track RCA (อิงหลักฐานโดยตรง)</p>'}
            ${r.w4 ? `<p>W4: ${r.w4}</p>` : ''}
            ${r.w5 ? `<p class="text-amber-900 font-medium">W5: ${r.w5}</p>` : ''}
          </div>
        </div>
      `).join('');
      safeCreateIcons();
    }

    function saveRcaItem(e) {
      e.preventDefault();
      const totalW = Object.values(state.weights).reduce((a, b) => a + Number(b || 0), 0) || 1;
      const machineShare = (Number(state.weights.Machine || 0) / totalW) * 100;
      if (machineShare > 75) {
        toast(`Anti-Bias Guardrail: น้ำหนัก Machine สูงถึง ${machineShare.toFixed(0)}% (> 75%) กรุณาลดอคติและทบทวนปัจจัย Man/Material/Method ก่อนบันทึก`, 'error');
        return;
      }
      const isDeep = state.rcaMode === 'deep';
      const w1 = document.getElementById('w1').value.trim();
      const w5 = document.getElementById('w5').value.trim();
      if (isDeep && (!w1 || !w5)) {
        toast('โหมด 5-Why กรุณากรอกอย่างน้อย Why 1 และ Why 5', 'warn');
        return;
      }
      const id = document.getElementById('rcaEditId').value;
      const item = {
        id: id || 'r-' + Date.now(),
        issue: document.getElementById('rcaIssue').value.trim(),
        factor: document.getElementById('rcaFactor').value,
        type: document.getElementById('rcaType').value,
        status: document.getElementById('rcaStatus').value || 'Pending',
        verifiedBy: document.getElementById('rcaVerifiedBy').value.trim() || 'Engineer',
        verifiedAt: new Date().toLocaleString('th-TH'),
        evidence: document.getElementById('rcaEvidence').value.trim(),
        w1,
        w2: document.getElementById('w2').value.trim(),
        w3: document.getElementById('w3').value.trim(),
        w4: document.getElementById('w4').value.trim(),
        w5
      };
      state.rca = id ? state.rca.map(x => x.id === id ? item : x) : [item, ...state.rca];
      persist();
      resetRcaForm();
      renderRCA();
      toast('บันทึก 5-Why พร้อมหลักฐานแล้ว');
    }

    function editRca(id) {
      const r = state.rca.find(x => x.id === id);
      if (!r) return;
      document.getElementById('rcaEditId').value = r.id;
      document.getElementById('rcaIssue').value = r.issue;
      document.getElementById('rcaFactor').value = r.factor;
      document.getElementById('rcaType').value = r.type;
      document.getElementById('rcaStatus').value = r.status || 'Pending';
      document.getElementById('rcaVerifiedBy').value = r.verifiedBy || '';
      document.getElementById('rcaEvidence').value = r.evidence;
      document.getElementById('w1').value = r.w1;
      document.getElementById('w2').value = r.w2;
      document.getElementById('w3').value = r.w3;
      document.getElementById('w4').value = r.w4 || '';
      document.getElementById('w5').value = r.w5;
    }

    function delRca(id) {
      state.rca = state.rca.filter(x => x.id !== id);
      persist();
      renderRCA();
      toast('ลบรายการ RCA แล้ว', 'warn');
    }

    function resetRcaForm() {
      document.getElementById('rcaForm').reset();
      document.getElementById('rcaEditId').value = '';
    }

    // =====================================================================
    // 6. MODULE 3: IE TOOLS & ADVISOR
    // =====================================================================
    function renderIeTools() {
      const f = document.getElementById('ieLossFilter').value;
      const list = IE_TOOLS_DATA.filter(x => f === 'ALL' || x.group === f);
      document.getElementById('ieToolsGrid').innerHTML = list.map(x => `
        <div class="panel p-5 border-t-4 border-t-steel-700 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-steel-100 text-steel-800">${x.group}</span>
            <div class="flex gap-1.5 text-[10px] font-bold">
              <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Impact: ${x.impact}</span>
              <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700">Effort: ${x.effort}</span>
            </div>
          </div>
          <h4 class="text-sm font-bold text-steel-800">${x.tool}</h4>
          <p class="text-xs text-slate-600 leading-relaxed">${x.desc}</p>
        </div>
      `).join('');
    }

    // =====================================================================
    // 8. MODULE 5: CAPA TRACKER
    // =====================================================================
    function renderCAPA() {
      const badge = {
        'Open': 'bg-rose-100 text-rose-800',
        'In Progress': 'bg-amber-100 text-amber-800',
        'Pending Verify': 'bg-sky-100 text-sky-800',
        'Closed': 'bg-emerald-100 text-emerald-800'
      };
      document.getElementById('capaBody').innerHTML = state.capa.map(c => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2.5 font-bold text-steel-800">${c.id}</td>
          <td class="px-3 py-2.5"><span class="px-2 py-0.5 rounded bg-slate-100 font-semibold">${c.type}</span></td>
          <td class="px-3 py-2.5 text-steel-700 font-medium">${c.wiRev || '-'}</td>
          <td class="px-3 py-2.5 whitespace-normal min-w-[240px]">${c.action}</td>
          <td class="px-3 py-2.5">${c.owner}</td>
          <td class="px-3 py-2.5">${c.due}</td>
          <td class="px-3 py-2.5">
            <select onchange="updateCapaStatus('${c.id}',this.value)" class="px-2 py-1 rounded-lg text-[11px] font-semibold ${badge[c.status] || ''}">
              ${['Open','In Progress','Pending Verify','Closed'].map(s => `<option value="${s}" ${c.status===s?'selected':''}>${s}</option>`).join('')}
            </select>
          </td>
          <td class="px-3 py-2.5 text-center">
            <button onclick="delCapa('${c.id}')" class="p-1 rounded text-rose-600 hover:bg-rose-50"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
          </td>
        </tr>
      `).join('');
      safeCreateIcons();
    }

    function addCapaRow(e) {
      e.preventDefault();
      state.capa.unshift({
        id: `CAPA-${String(state.capa.length + 1).padStart(2, '0')}`,
        type: document.getElementById('cpType').value,
        wiRev: document.getElementById('cpWiRev').value.trim() || '-',
        action: document.getElementById('cpAction').value.trim(),
        owner: document.getElementById('cpOwner').value.trim(),
        due: document.getElementById('cpDue').value,
        status: 'Open'
      });
      persist();
      e.target.reset();
      document.getElementById('capaAddForm').classList.add('hidden');
      renderCAPA();
      toast('เพิ่ม CAPA Action แล้ว');
    }

    function updateCapaStatus(id, status) {
      state.capa = state.capa.map(c => c.id === id ? { ...c, status } : c);
      persist();
      renderCAPA();
      toast(`อัปเดต ${id} เป็น ${status}`, 'info');
    }

    function delCapa(id) {
      state.capa = state.capa.filter(c => c.id !== id);
      persist();
      renderCAPA();
      toast('ลบ CAPA แล้ว', 'warn');
    }

    // =====================================================================
    // 9. MODULE 5: POST-IMPROVEMENT ENTRY & BEFORE/AFTER
    // =====================================================================
    function getBaselineRate() {
      const a = DATASETS.baseline.reduce((s, r) => s + r.actual, 0);
      const sc = DATASETS.baseline.reduce((s, r) => s + r.scrap, 0);
      return a ? (sc / a) * 100 : 2.68;
    }

    function previewPostMath() {
      const act = Number(document.getElementById('pActual').value);
      const sc = Number(document.getElementById('pScrap').value);
      if (!act || Number.isNaN(sc)) {
        ['livePostRate', 'liveDeltaPp', 'livePctRed'].forEach(id => document.getElementById(id).textContent = '-');
        return;
      }
      const base = getBaselineRate();
      const postRate = (sc / act) * 100;
      const deltaPp = postRate - base;
      const pctRed = ((base - postRate) / base) * 100;
      document.getElementById('livePostRate').textContent = postRate.toFixed(2) + '%';
      document.getElementById('liveDeltaPp').textContent = (deltaPp >= 0 ? '+' : '') + deltaPp.toFixed(2) + ' pp';
      document.getElementById('livePctRed').textContent = pctRed.toFixed(1) + '%';
    }

    function savePostEntry(e) {
      e.preventDefault();
      const act = Number(document.getElementById('pActual').value);
      const sc = Number(document.getElementById('pScrap').value);
      const postRate = (sc / act) * 100;
      const deltaPp = postRate - getBaselineRate();
      const chkScrap = document.getElementById('gateScrap').checked;
      const chkWi = document.getElementById('gateWi').checked;
      const chkSign = document.getElementById('gateSign').checked;

      if (chkScrap && postRate > TARGET_SCRAP) {
        toast(`Closure Gate: Scrap Rate (${postRate.toFixed(2)}%) ยังเกินเป้าหมาย ${TARGET_SCRAP.toFixed(2)}% ไม่สามารถติ๊กผ่านเกณฑ์ได้`, 'error');
        return;
      }
      const openPrev = state.capa.filter(c => c.type === 'Preventive' && c.status !== 'Closed');
      if (chkSign && openPrev.length > 0) {
        toast(`Closure Gate: ยังมี Preventive CAPA (${openPrev.map(c => c.id).join(', ')}) ที่ยังไม่ Closed`, 'error');
        return;
      }
      const gateOk = chkScrap && chkWi && chkSign && postRate <= TARGET_SCRAP && openPrev.length === 0;

      state.post.unshift({
        id: 'p-' + Date.now(),
        capaId: document.getElementById('pCapaId').value.trim(),
        wiRev: document.getElementById('pWiRev').value.trim(),
        start: document.getElementById('pStart').value,
        end: document.getElementById('pEnd').value,
        machine: document.getElementById('pMachine').value,
        cost: Number(document.getElementById('pCost').value) || 0,
        actual: act,
        scrap: sc,
        dt: Number(document.getElementById('pDT').value) || 0,
        postRate,
        deltaPp,
        gateOk,
        signoff: document.getElementById('pSignoff').value.trim()
      });
      persist();
      renderPost();
      toast('บันทึกข้อมูลหลังปรับปรุงแล้ว');
    }

    function loadDemoPost() {
      document.getElementById('pCapaId').value = 'CAPA-02';
      document.getElementById('pWiRev').value = 'WI-CNC-03 Rev.3';
      document.getElementById('pStart').value = '2026-11-21';
      document.getElementById('pEnd').value = '2026-11-27';
      document.getElementById('pMachine').value = 'MC-03';
      document.getElementById('pCost').value = '18500';
      document.getElementById('pActual').value = '2800';
      document.getElementById('pScrap').value = '22';
      document.getElementById('pDT').value = '80';
      document.getElementById('gateScrap').checked = true;
      document.getElementById('gateWi').checked = true;
      document.getElementById('gateSign').checked = true;
      document.getElementById('pSignoff').value = 'วิศวกร IE / หัวหน้า QA';
      previewPostMath();
    }

    function renderPost() {
      const base = getBaselineRate();
      const totalAct = state.post.reduce((s, r) => s + r.actual, 0);
      const totalSc = state.post.reduce((s, r) => s + r.scrap, 0);
      const pill = document.getElementById('postSummaryPill');
      if (totalAct) {
        const pr = (totalSc / totalAct) * 100;
        const red = ((base - pr) / base) * 100;
        pill.textContent = `After ${pr.toFixed(2)}% (ลด ${red.toFixed(1)}% vs Base ${base.toFixed(2)}%)`;
        pill.className = `text-xs font-semibold px-3 py-1 rounded-full ${pr <= TARGET_SCRAP ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800'}`;
      } else {
        pill.textContent = 'ยังไม่มีข้อมูล';
        pill.className = 'text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700';
      }

      document.getElementById('postTableBody').innerHTML = state.post.length ? state.post.map(r => `
        <tr class="hover:bg-slate-50">
          <td class="px-3 py-2 font-bold text-steel-800">${r.capaId}</td>
          <td class="px-3 py-2">${r.machine}</td>
          <td class="px-3 py-2">${r.wiRev}</td>
          <td class="px-3 py-2 text-right font-bold ${r.postRate <= TARGET_SCRAP ? 'text-emerald-600' : 'text-amber-600'}">${r.postRate.toFixed(2)}%</td>
          <td class="px-3 py-2 text-right text-emerald-700">${r.deltaPp >= 0 ? '+' : ''}${r.deltaPp.toFixed(2)} pp</td>
          <td class="px-3 py-2 text-right">${r.cost.toLocaleString()}</td>
          <td class="px-3 py-2">${r.gateOk ? '<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">PASS</span>' : '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">PENDING</span>'}</td>
          <td class="px-3 py-2">${r.signoff}</td>
        </tr>
      `).join('') : `<tr><td colspan="8" class="px-3 py-5 text-center text-slate-400">กรอกข้อมูลหลังปรับปรุงทางซ้ายเพื่อแสดงประวัติ</td></tr>`;

      destroyChart('ba');
      const machines = ['MC-01', 'MC-02', 'MC-03', 'MC-04', 'MC-05'];
      const bRates = machines.map(m => {
        const sub = DATASETS.baseline.filter(r => r.machine === m);
        return Number(((sub.reduce((s, r) => s + r.scrap, 0) / sub.reduce((s, r) => s + r.actual, 0)) * 100).toFixed(2));
      });
      const aRates = machines.map(m => {
        const sub = state.post.filter(r => r.machine === m);
        const a = sub.reduce((s, r) => s + r.actual, 0);
        const sc = sub.reduce((s, r) => s + r.scrap, 0);
        return a ? Number(((sc / a) * 100).toFixed(2)) : 0;
      });
      charts.ba = new Chart(document.getElementById('cBeforeAfter'), {
        type: 'bar',
        data: {
          labels: machines,
          datasets: [
            { label: 'Before (Baseline %)', data: bRates, backgroundColor: '#E11D48', borderRadius: 6 },
            { label: 'After (Post %)', data: aRates, backgroundColor: '#059669', borderRadius: 6 },
            { label: 'Target 1.20%', data: machines.map(() => TARGET_SCRAP), type: 'line', borderColor: '#1F3864', borderDash: [5, 5], pointRadius: 0 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { font: { family: 'Prompt', size: 11 } } } }, scales: { y: { beginAtZero: true } } }
      });
    }

    function exportBaselineCSV() {
      const hdr = ['Date','Machine','Shift','Lot','Actual','Scrap','Scrap_Pct','Defect','Coolant_C','Downtime_Min','WI_Ref'];
      const lines = state.dataset.map(r => [
        r.date, r.machine, r.shift, r.lot, r.actual, r.scrap,
        ((r.scrap / r.actual) * 100).toFixed(2), r.defect, r.coolant, r.dt, `"${r.wi}"`
      ].join(','));
      const blob = new Blob(['\uFEFF' + [hdr.join(','), ...lines].join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `IE_Dataset_${new Date().toISOString().slice(0,10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast('ส่งออก CSV เรียบร้อย');
    }

    function renderModule(id) {
      if (id === 'intake') renderIntake();
      if (id === 'rca') renderRCA();
      if (id === 'tools') renderIeTools();
      if (id === 'post') renderPost();
    }

    function renderAll() {
      [renderIntake, renderRCA, renderIeTools, renderCAPA, renderPost].forEach(fn => {
        try { fn(); } catch (e) { console.error(fn.name, e); }
      });
    }

    // =====================================================================
    // 10. ENHANCED EXCEL (.XLSX) IMPORT, VALIDATION GATE & JSON BACKUP
    // =====================================================================
    let pendingValidatedRows = [];
    const VALID_MACHINES = ['MC-01', 'MC-02', 'MC-03', 'MC-04', 'MC-05'];

    function normalizeExcelDate(val) {
      if (typeof val === 'number' && typeof XLSX !== 'undefined' && XLSX.SSF && XLSX.SSF.parse_date_code) {
        const d = XLSX.SSF.parse_date_code(val);
        if (d) {
          return `${d.y}-${String(d.m).padStart(2, '0')}-${String(d.d).padStart(2, '0')}`;
        }
      }
      return String(val || '2026-11-01').slice(0, 10);
    }

    function buildDefectMap(wb) {
      const defSheet = wb.Sheets['03_Defect_Log'];
      if (!defSheet) return null;
      const defRows = XLSX.utils.sheet_to_json(defSheet, { range: 3 });
      const map = {};
      defRows.forEach(r => {
        const m = String(r.Machine_ID || r.machine || '').trim();
        const dt = normalizeExcelDate(r.Date || r.date);
        const sh = String(r.Shift || r.shift || 'A').trim().charAt(0).toUpperCase() === 'B' ? 'B' : 'A';
        const dType = String(r.Defect_Type || r.defect || '').trim();
        const qty = Number(r.Defect_Qty ?? 1) || 0;
        if (!m || !dType || qty <= 0) return;
        const key = `${dt}|${m}|${sh}`;
        if (!map[key]) map[key] = {};
        map[key][dType] = (map[key][dType] || 0) + qty;
      });
      return map;
    }

    const VENDOR_EXCEL_B64 = "";

    async function loadVendorExcel() {
      try {
        if (typeof XLSX === 'undefined') throw new Error('ยังโหลดไลบรารี SheetJS ไม่สำเร็จ');
        let wb;
        try {
          const res = await fetch('vendor/Factory_Production_Scrap_Raw_Data_2026.xlsx');
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const buf = await res.arrayBuffer();
          wb = XLSX.read(new Uint8Array(buf), { type: 'array' });
        } catch (_fetchErr) {
          if (!VENDOR_EXCEL_B64 || VENDOR_EXCEL_B64.startsWith('__')) throw _fetchErr;
          wb = XLSX.read(VENDOR_EXCEL_B64, { type: 'base64' });
        }
        const prodSheet = wb.Sheets['02_Production_Log'] || wb.Sheets[wb.SheetNames[0]];
        const rawRows = XLSX.utils.sheet_to_json(prodSheet, { range: wb.Sheets['02_Production_Log'] ? 3 : 0 });
        const defectMap = buildDefectMap(wb);
        validateAndStageRows(rawRows, 'Factory_Production_Scrap_Raw_Data_2026.xlsx', defectMap);
      } catch (err) {
        toast(`โหลดไฟล์จาก vendor ไม่สำเร็จ: ${err.message}`, 'error');
      }
    }

    function handleFileUpload(e) {
      const file = e.target.files[0];
      if (!file) return;
      const ext = file.name.split('.').pop().toLowerCase();
      if (ext === 'xlsx' || ext === 'xls') {
        const reader = new FileReader();
        reader.onload = ev => {
          try {
            if (typeof XLSX === 'undefined') throw new Error('ยังโหลดไลบรารี SheetJS ไม่สำเร็จ');
            const wb = XLSX.read(new Uint8Array(ev.target.result), { type: 'array' });
            const prodSheet = wb.Sheets['02_Production_Log'] || wb.Sheets[wb.SheetNames[0]];
            const rawRows = XLSX.utils.sheet_to_json(prodSheet, { range: wb.Sheets['02_Production_Log'] ? 3 : 0 });
            const defectMap = buildDefectMap(wb);
            validateAndStageRows(rawRows, file.name, defectMap);
          } catch (err) {
            toast(`อ่านไฟล์ Excel ไม่สำเร็จ: ${err.message}`, 'error');
          }
          e.target.value = '';
        };
        reader.readAsArrayBuffer(file);
      } else {
        handleCSVUpload(e);
      }
    }

    function validateAndStageRows(rawRows, fileName, defectMap = null) {
      const valid = [];
      const issues = [];
      rawRows.forEach((r, idx) => {
        const m = String(r.Machine_ID || r.machine || '').trim();
        const act = Number(r.Actual_Qty ?? r.actual);
        const scrRaw = r.Scrap_Qty ?? r.scrap ?? 0;
        const scr = Number(scrRaw);
        if (!VALID_MACHINES.includes(m)) {
          issues.push(`แถว ${idx + 5}: รหัสเครื่องจักรไม่ถูกต้อง ("${m || 'ว่าง'}")`);
          return;
        }
        if (!Number.isFinite(act) || act <= 0) {
          issues.push(`แถว ${idx + 5}: ค่า Actual_Qty ว่างหรือไม่ถูกต้อง`);
          return;
        }
        if (!Number.isFinite(scr) || scr < 0) {
          issues.push(`แถว ${idx + 5}: ค่า Scrap_Qty ติดลบหรือไม่ถูกต้อง`);
          return;
        }
        const sh = String(r.Shift || r.shift || 'A').trim().charAt(0).toUpperCase() === 'B' ? 'B' : 'A';
        const dateStr = normalizeExcelDate(r.Date || r.date);
        const breakdown = defectMap ? defectMap[`${dateStr}|${m}|${sh}`] : null;
        let defectLabel = String(r.Defect_Type || r.defect || '').trim();
        if (!defectLabel && breakdown) {
          const top = Object.entries(breakdown).sort((a, b) => b[1] - a[1])[0];
          defectLabel = top ? top[0] : 'None';
        }
        if (!defectLabel) defectLabel = scr > 0 ? 'OD_Oversize' : 'None';

        valid.push({
          date: dateStr,
          machine: m,
          shift: sh,
          lot: String(r.Material_Lot || r.lot || 'LOT-ST41-01').trim(),
          actual: act,
          scrap: scr,
          defect: defectLabel,
          defectBreakdown: breakdown || null,
          coolant: Number(r.Coolant_Temp_C ?? r.coolant ?? 25.0) || 25.0,
          dt: Number(r.Downtime_Min ?? r.dt ?? 0) || 0,
          wi: String(r.WI_Ref || r.wi || `WI-CNC-${m.slice(-2)}`).trim()
        });
      });

      pendingValidatedRows = valid;
      if (issues.length > 0) {
        const box = document.getElementById('validationGateBox');
        document.getElementById('valGateTitle').textContent = `Data Validation Gate (${fileName}): ผ่าน ${valid.length} แถว / พบข้อผิดพลาด ${issues.length} แถว`;
        document.getElementById('valGateList').innerHTML = issues.slice(0, 30).map(s => `<div>• ${escapeXml(s)}</div>`).join('') + (issues.length > 30 ? `<div class="font-semibold">...และอีก ${issues.length - 30} รายการ</div>` : '');
        box.classList.remove('hidden');
        safeCreateIcons();
        toast(`พบข้อมูลผิดพลาด ${issues.length} แถว กรุณาตรวจสอบก่อนอนุมัติ`, 'warn');
      } else {
        approveValidatedData(fileName);
      }
    }

    function approveValidatedData(fileName = 'Uploaded File') {
      if (!pendingValidatedRows.length) {
        toast('ไม่มีแถวข้อมูลที่ผ่านการตรวจสอบ', 'error');
        return;
      }
      state.dataset = [...pendingValidatedRows];
      state.modeLabel = `Excel/CSV (${state.dataset.length} แถว)`;
      document.getElementById('sidebarDataMode').textContent = state.modeLabel;
      document.getElementById('intakeValidationBadge').textContent = `Validation Gate Approved: ${state.dataset.length} แถว`;
      document.getElementById('validationGateBox').classList.add('hidden');
      autoPopulateRcaFromDataset(state.dataset);
      renderIntake();
      renderRCA();
      toast(`อนุมัติและนำเข้า ${state.dataset.length} แถวเรียบร้อย (อัปเดต 4W1H อัตโนมัติ)`);
    }

    function exportBackupJSON() {
      const payload = {
        exportedAt: new Date().toISOString(),
        state: {
          weights: state.weights,
          w41h: state.w41h,
          causes: state.causes,
          rca: state.rca,
          capa: state.capa,
          post: state.post
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `IE_RCA_CAPA_Backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('สำรองข้อมูลเป็นไฟล์ JSON เรียบร้อย');
    }

    function importBackupJSON(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          const s = parsed.state || parsed;
          if (s.weights) state.weights = s.weights;
          if (s.w41h) state.w41h = s.w41h;
          if (s.causes) state.causes = s.causes;
          if (s.rca) state.rca = s.rca;
          if (s.capa) state.capa = s.capa;
          if (s.post) state.post = s.post;
          persist();
          renderAll();
          toast(`นำเข้าข้อมูลสำรองจาก ${file.name} เรียบร้อย`);
        } catch (err) {
          toast(`ไฟล์ JSON ไม่ถูกต้อง: ${err.message}`, 'error');
        }
        e.target.value = '';
      };
      reader.readAsText(file, 'utf-8');
    }

    function initApp() {
      const today = new Date().toISOString().slice(0, 10);
      const pStart = document.getElementById('pStart');
      const pEnd = document.getElementById('pEnd');
      const cpDue = document.getElementById('cpDue');
      if (pStart) pStart.value = today;
      if (pEnd) pEnd.value = today;
      if (cpDue) cpDue.value = today;
      applyAuthUI();
      safeCreateIcons();
      renderAll();
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }