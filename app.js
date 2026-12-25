/* ASSK Grampanchayat Karnal - Cloud app.js (Google Sheet + Drive + Apps Script) */

const ASSK_CONFIG = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzcCN-i9AC0qSTCJm9YOFk6N0g5Bsvnkc9kqCkrUsZZVXjXoY_muW8CShki3FV2OK8f/exec',
  sessionKey: 'gp_karnal_cloud_session',
  upiId: '9529978587@upi',
  payeeName: 'ASSK Grampanchayat Karnal',
  panchayatName: 'ग्रामपंचायत कर्नाळ',
  address: 'ता. मिरज, जि. सांगली - ४१६३०४',
  phone: '+91 98765 43210',
  email: 'contact@karnalgp.com'
};

const ASSK_SERVICES = [
  {
    id: 'marriage',
    name: 'विवाह नोंदणी दाखला (Marriage Certificate)',
    shortName: 'विवाह नोंदणी दाखला',
    enNote: 'Marriage Certificate Fee',
    category: 'certificates',
    categoryLabel: 'विवाह / दाखला',
    tagClass: 'tag-hot',
    icon: '💍',
    fee: 50,
    duration: '५ ते ७ दिवस',
    authority: 'विवाह निबंधक / ग्रामसेवक',
    highlight: true,
    desc: 'महाराष्ट्र विवाह नोंदणी कायद्यानुसार अधिकृत विवाह नोंदणी प्रमाणपत्र.',
    warning: 'कागदपत्र तपासणीसाठी दिलेल्या तारखेला वधू-वर आणि ३ साक्षीदार यांची ओळखपत्रे सोबत आणावीत.',
    docs: [
      'लग्नपत्रिका (मूळ किंवा झेरॉक्स)',
      'वधू व वर दोघांचे आधार कार्ड व वयाचा पुरावा',
      'लग्नाचे २ फोटो व पासपोर्ट साईज फोटो',
      '३ साक्षीदारांचे आधार कार्ड / मतदान कार्ड',
      'चालू वर्षाची घरपट्टी पावती'
    ],
    extraFields: [
      { id: 'groomName', label: 'वराचे पूर्ण नाव', type: 'text', required: true },
      { id: 'brideName', label: 'वधूचे पूर्ण नाव', type: 'text', required: true },
      { id: 'marriageDate', label: 'विवाह दिनांक', type: 'date', required: true },
      { id: 'marriagePlace', label: 'विवाह स्थळ', type: 'text', required: true },
      { id: 'witnessNames', label: 'साक्षीदारांची नावे (किमान ३)', type: 'text', required: false }
    ]
  },
  {
    id: 'birth',
    name: 'जन्म नोंद दाखला (Birth Certificate)',
    shortName: 'जन्म नोंद दाखला',
    enNote: 'Birth Certificate Fee',
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-blue',
    icon: '👶',
    fee: 50,
    duration: '३ ते ५ दिवस',
    authority: 'ग्रामपंचायत निबंधक',
    highlight: false,
    desc: 'ग्रामपंचायत कर्नाळ कार्यक्षेत्रातील जन्माची अधिकृत नोंद.',
    warning: 'CRS QR कोड दाखल्यासाठी १ ते दीड महिना लागू शकतो.',
    docs: ['दवाखाना जन्म अहवाल', 'आई-वडिलांचे आधार कार्ड', 'विहित अर्ज / जुना दाखला झेरॉक्स'],
    extraFields: [
      { id: 'childName', label: 'बाळाचे पूर्ण नाव', type: 'text', required: true },
      { id: 'birthDate', label: 'जन्म दिनांक', type: 'date', required: true },
      { id: 'parentsName', label: 'आई व वडिलांचे नाव', type: 'text', required: true }
    ]
  },
  {
    id: 'death',
    name: 'मृत्यू नोंद दाखला (Death Certificate)',
    shortName: 'मृत्यू नोंद दाखला',
    enNote: 'Death Certificate Fee',
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-blue',
    icon: '📜',
    fee: 50,
    duration: '३ ते ५ दिवस',
    authority: 'ग्रामपंचायत निबंधक',
    highlight: false,
    desc: 'ग्रामपंचायत कर्नाळ क्षेत्रातील मृत्यूची अधिकृत शासकीय नोंद.',
    warning: 'CRS QR कोड दाखल्यासाठी १ ते दीड महिना लागू शकतो.',
    docs: ['डॉक्टर मृत्यू प्रमाणपत्र', 'मयताचे आधार कार्ड', 'स्मशानभूमी पावती'],
    extraFields: [
      { id: 'deceasedName', label: 'मयताचे पूर्ण नाव', type: 'text', required: true },
      { id: 'deathDate', label: 'मृत्यू दिनांक', type: 'date', required: true },
      { id: 'deathPlace', label: 'मृत्यू स्थळ', type: 'text', required: true }
    ]
  },
  {
    id: 'residence',
    name: 'रहिवासी दाखला (Residence Certificate)',
    shortName: 'रहिवासी दाखला',
    enNote: 'Residence Certificate Fee',
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-green',
    icon: '🏠',
    fee: 40,
    duration: '१ ते ३ दिवस',
    authority: 'सरपंच / ग्रामसेवक',
    highlight: false,
    desc: 'अर्जदार कर्नाळ गावातील स्थानिक रहिवासी असल्याचा पुरावा.',
    warning: '',
    docs: ['शिधापत्रिका (Ration Card)', 'आधार / मतदान कार्ड', 'वीज बिल व घरपट्टी पावती'],
    extraFields: [
      { id: 'wardNo', label: 'वॉर्ड क्र. / गल्ली', type: 'text', required: true },
      { id: 'yearsResiding', label: 'वास्तव्य कालावधी (वर्षे)', type: 'text', required: false },
      { id: 'purpose', label: 'कारण', type: 'text', required: true }
    ]
  },
  {
    id: 'niradhar',
    name: 'निराधार असल्याचा दाखला (Niradhar Certificate)',
    shortName: 'निराधार दाखला',
    enNote: 'Niradhar Certificate Fee',
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-green',
    icon: '🤝',
    fee: 30,
    duration: '२ ते ३ दिवस',
    authority: 'ग्रामसेवक / ग्रामविकास अधिकारी',
    highlight: false,
    desc: 'स्थानिक चौकशीच्या आधारे निराधार असल्याचा ग्रामपंचायत दाखला.',
    warning: '',
    docs: ['आधार कार्ड', 'रेशन कार्ड / रहिवासी पुरावा', 'अर्जदाराचा फोटो'],
    extraFields: [
      { id: 'wardNo', label: 'वॉर्ड क्र. / गल्ली', type: 'text', required: true },
      { id: 'purpose', label: 'कारण / योजना', type: 'text', required: false }
    ]
  },
  {
    id: 'namuna8',
    name: 'नमुना नं. ८ चा उतारा (Namuna 8)',
    shortName: 'नमुना नं. ८ चा उतारा',
    enNote: 'Namuna 8 Extract Fee',
    category: 'tax',
    categoryLabel: 'कर / उतारा',
    tagClass: 'tag-purple',
    icon: '📋',
    fee: 50,
    duration: '१ दिवस',
    authority: 'ग्रामसेवक',
    highlight: false,
    desc: 'मालमत्तेची नोंद व कर आकारणी उतारा.',
    warning: 'चालू कर थकबाकी नसावी.',
    docs: ['चालू कर पावती', 'आधार कार्ड'],
    extraFields: [
      { id: 'propertyNo', label: 'मिळकत क्र.', type: 'text', required: true },
      { id: 'wardNo', label: 'वॉर्ड क्र.', type: 'text', required: false }
    ]
  },
  {
    id: 'yenebaki',
    name: 'येणेबाकी नसल्याचा दाखला (No Dues)',
    shortName: 'येणेबाकी नसल्याचा दाखला',
    enNote: 'No Dues Certificate Fee',
    category: 'tax',
    categoryLabel: 'कर / उतारा',
    tagClass: 'tag-purple',
    icon: '✅',
    fee: 30,
    duration: '१ दिवस',
    authority: 'ग्रामसेवक / लिपिक',
    highlight: false,
    desc: 'घरपट्टी व पाणीपट्टी पूर्ण भरल्याचा दाखला.',
    warning: 'थकबाकी असल्यास दाखला मिळणार नाही.',
    docs: ['घरपट्टी व पाणीपट्टी पावती', 'आधार कार्ड'],
    extraFields: [
      { id: 'propertyNo', label: 'मिळकत क्र.', type: 'text', required: true },
      { id: 'receiptNo', label: 'पावती क्र.', type: 'text', required: false }
    ]
  },
  {
    id: 'noc',
    name: 'परवाने व ना-हरकत प्रमाणपत्र (NOC)',
    shortName: 'ना-हरकत दाखला (NOC)',
    enNote: 'NOC Certificate Fee',
    category: 'permits',
    categoryLabel: 'परवाना / NOC',
    tagClass: 'tag-blue',
    icon: '🏗️',
    fee: 100,
    duration: '३ ते ७ दिवस',
    authority: 'मासिक सभा / सरपंच',
    highlight: false,
    desc: 'बांधकाम, व्यवसाय, नळ किंवा वीज मीटरसाठी NOC.',
    warning: '',
    docs: ['आधार कार्ड व नमुना ८ उतारा', 'चालू कर पावती'],
    extraFields: [
      { id: 'nocType', label: 'NOC प्रकार', type: 'text', required: true },
      { id: 'propertyNo', label: 'मिळकत / गट क्र.', type: 'text', required: true }
    ]
  },
  {
    id: 'other',
    name: 'इतर ग्रामपंचायत दाखले / अर्ज',
    shortName: 'इतर दाखला',
    enNote: 'GP Certificate Fee',
    category: 'permits',
    categoryLabel: 'इतर सेवा',
    tagClass: 'tag-green',
    icon: '📁',
    fee: 50,
    duration: '२ ते ५ दिवस',
    authority: 'ग्रामपंचायत कार्यालय',
    highlight: false,
    desc: 'शौचालय, हयातीचा दाखला व इतर प्रमाणपत्रे.',
    warning: '',
    docs: ['आधार कार्ड', 'संबंधित पुरावा'],
    extraFields: [
      { id: 'otherTitle', label: 'कोणता दाखला हवा?', type: 'text', required: true },
      { id: 'purpose', label: 'तपशील', type: 'text', required: false }
    ]
  }
];

function escHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSettings() {
  return ASSK_CONFIG;
}

function getApplications() {
  return [];
}

function getServiceById(id) {
  return ASSK_SERVICES.find(s => s.id === id) || ASSK_SERVICES[0];
}

function buildUpiPaymentLink(service, customFee) {
  const fee = Number(customFee !== undefined && customFee !== '' ? customFee : (service ? service.fee : 50));
  const note = String((service && service.enNote) || 'GP Certificate Fee').slice(0, 40);
  // '@' in pa= kept literal for best compatibility across PhonePe / GPay / Paytm / BHIM
  return `upi://pay?pa=${ASSK_CONFIG.upiId}&pn=${encodeURIComponent(ASSK_CONFIG.payeeName)}&am=${fee.toFixed(2)}&cu=INR&tn=${encodeURIComponent(note)}`;
}

function fmtDateIN(iso) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '-';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

async function apiPost(payload) {
  const res = await fetch(ASSK_CONFIG.SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  return await res.json();
}

async function verifyAppById(appNo) {
  const url = `${ASSK_CONFIG.SCRIPT_URL}?action=verify&appNo=${encodeURIComponent(appNo.trim())}`;
  const res = await fetch(url);
  return await res.json();
}

function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(ASSK_CONFIG.sessionKey) || localStorage.getItem(ASSK_CONFIG.sessionKey));
  } catch {
    return null;
  }
}

function setSession(obj, remember) {
  const txt = JSON.stringify(obj);
  sessionStorage.setItem(ASSK_CONFIG.sessionKey, txt);
  if (remember) localStorage.setItem(ASSK_CONFIG.sessionKey, txt);
}

function clearSession() {
  sessionStorage.removeItem(ASSK_CONFIG.sessionKey);
  localStorage.removeItem(ASSK_CONFIG.sessionKey);
}

function showToast(msg, type = 'info') {
  let el = document.getElementById('assk-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'assk-toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className = `toast show ${type}`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function toggleMobileMenu() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.toggle('open');
}

function isIssuedStatus(status) {
  return status === 'Issued' || status === 'दाखला वाटप केले आहे';
}

function statusBadgeHtml(status) {
  if (isIssuedStatus(status)) {
    return '<span class="badge" style="background:#dbeafe; color:#1e40af; border:1px solid #93c5fd;">✅ दाखला वाटप केले आहे</span>';
  }
  if (status === 'Approved') return '<span class="badge badge-approved">✅ मंजूर (तपासणीसाठी बोलाविले)</span>';
  if (status === 'Rejected') return '<span class="badge badge-rejected">❌ नाकारले</span>';
  return '<span class="badge badge-pending">⏳ पेमेंट तपासणी प्रलंबित</span>';
}

function buildVerificationSlipHTML(r) {
  const svc = getServiceById(r.serviceId);
  const extraRows = r.extra && Object.keys(r.extra).length
    ? Object.entries(r.extra).filter(([, v]) => v).map(([k, v]) => {
        const f = svc.extraFields.find(x => x.id === k);
        return `<tr><td style="font-weight:700; width:38%; background:#f8fafc;">${escHtml(f ? f.label : k)}</td><td>${escHtml(v)}</td></tr>`;
      }).join('')
    : '';

  const visitBlock = isIssuedStatus(r.status)
    ? `<div style="background:#eff6ff; border:2px solid #2563eb; border-radius:8px; padding:12px 16px; margin:16px 0; color:#1e3a8a;">
         <strong style="font-size:17px;">✅ दाखला वाटप केले आहे (Certificate Issued)</strong><br>
         <span>${escHtml(r.remarks || 'तुमचा दाखला तयार करून अपलोड करण्यात आला आहे. खालील बटनावरून PDF डाउनलोड करू शकता.')}</span>
       </div>`
    : (r.status === 'Approved' && r.visitDate
        ? `<div style="background:#f0fdf4; border:2px solid #16a34a; border-radius:8px; padding:12px 16px; margin:16px 0; color:#14532d;">
             <strong style="font-size:17px;">📅 कागदपत्र तपासणीसाठी येण्याची तारीख: ${escHtml(fmtDateIN(r.visitDate))}</strong><br>
             <span>${escHtml(r.remarks || 'कृपया सर्व मूळ कागदपत्रांसह ग्रामपंचायत कार्यालयात उपस्थित राहावे.')}</span>
           </div>`
        : (r.status === 'Rejected'
            ? `<div style="background:#fef2f2; border:2px solid #dc2626; border-radius:8px; padding:12px 16px; margin:16px 0; color:#991b1b;">
                 <strong>❌ अर्ज नाकारण्यात आला आहे.</strong><br>कारण: ${escHtml(r.remarks || '-')}
               </div>`
            : `<div style="background:#fefce8; border:2px solid #d97706; border-radius:8px; padding:12px 16px; margin:16px 0; color:#854d0e;">
                 <strong>⏳ अर्जाची व पेमेंटची तपासणी प्रलंबित आहे.</strong>
               </div>`));

  const pdfBtn = r.certPdfUrl
    ? `<div style="text-align:center; margin:12px 0;" class="no-print">
         <a href="${escHtml(r.certPdfUrl)}" target="_blank" class="btn btn-green btn-sm">📄 Verification PDF उघडा</a>
       </div>`
    : '';

  return `
    <div class="letterhead-sheet" id="printableSlip">
      <div class="lh-header">
        <p style="font-weight:700; color:#ea580c;">महाराष्ट्र शासन • आपले सरकार सेवा केंद्र (ASSK)</p>
        <h2>🏛️ ${escHtml(ASSK_CONFIG.panchayatName)}</h2>
        <p>${escHtml(ASSK_CONFIG.address)} | फोन: ${escHtml(ASSK_CONFIG.phone)}</p>
      </div>

      <div class="lh-meta">
        <span>अर्ज क्र. (Application ID): <strong>${escHtml(r.appNo)}</strong></span>
        <span>अर्ज दिनांक: ${escHtml(r.date)}</span>
      </div>

      <div class="lh-title">ऑनलाईन अर्ज पडताळणी प्रत (Verification Copy)</div>

      <table style="width:100%; min-width:0; border-collapse:collapse; margin-bottom:14px; border:1px solid #cbd5e1;">
        <tr><td style="font-weight:700; width:38%; background:#f8fafc;">अर्जदाराचे नाव</td><td>${escHtml(r.name)}</td></tr>
        <tr><td style="font-weight:700; background:#f8fafc;">सेवा / दाखला प्रकार</td><td>${escHtml(r.service)}</td></tr>
        <tr><td style="font-weight:700; background:#f8fafc;">पत्ता / वॉर्ड</td><td>${escHtml(r.address || '-')}</td></tr>
        <tr><td style="font-weight:700; background:#f8fafc;">शुल्क व UTR क्र.</td><td>₹${Number(r.fee || 0)} | ${escHtml(r.utr || '-')}</td></tr>
        <tr><td style="font-weight:700; background:#f8fafc;">सद्यस्थिती</td><td>${escHtml(r.status)}</td></tr>
        ${extraRows}
      </table>

      ${visitBlock}
      ${pdfBtn}

      <div style="margin-top:24px; padding:14px 16px; border:2px dashed #dc2626; background:#fff5f5; border-radius:8px; color:#991b1b; font-weight:700; text-align:center; font-size:15px;">
        ⚠️ शेरा: ही माहिती फक्त पडताळणीसाठी (Verification) आहे.<br>
        <span style="font-weight:600; font-size:13.5px; color:#7f1d1d;">
          या प्रतीवर कोणतीही डिजिटल किंवा हस्तलिखित सही व शिक्का नाही. मूळ प्रमाणपत्र मिळवण्यासाठी दिलेल्या तारखेला सर्व मूळ कागदपत्रांसह ग्रामपंचायत कार्यालयात प्रत्यक्ष उपस्थित राहावे.
        </span>
      </div>
    </div>`;
}
