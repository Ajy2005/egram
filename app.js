// Tumchi Google Apps Script Web App URL ithe paste kara
const API_URL = "https://script.google.com/macros/s/AKfycbxcwI3kIhbBzHIssZ0E82as2k4M_XE3b5UntFtCUqPbtFhauvzvyyZHI4aUVn4ulU9Q/exec";
/* =========================================================
   ASSK Grampanchayat Karnal - Unified Data & Logic Engine
   Technical Support: Ajay Creation
   ========================================================= */

const ASSK_CONFIG = {
  dbKey: 'gp_karnal_apps_v2',
  settingsKey: 'gp_karnal_settings_v2',
  sessionKey: 'gp_karnal_session_v2',
  // Google Apps Script Web App URL (इच्छिक - पुढे जोडायचे असल्यास येथे लिंक टाका)
  googleScriptUrl: 'https://script.google.com/macros/s/AKfycbxcwI3kIhbBzHIssZ0E82as2k4M_XE3b5UntFtCUqPbtFhauvzvyyZHI4aUVn4ulU9Q/exec'
};

const DEFAULT_SETTINGS = {
  panchayatName: 'ग्रामपंचायत कर्नाळ',
  address: 'ता. मिरज, जि. सांगली - ४१६३०४',
  phone: '+91 98765 43210',
  email: 'contact@karnalgp.com',
  upiId: 'gpkarnal@upi',
  upiName: 'Grampanchayat Karnal ASSK',
  // Demo Credentials (बदलण्यासाठी येथे अपडेट करा)
  operators: [
    { id: 'admin', pass: '1234', name: 'ॲडमिन ऑपरेटर', role: 'Administrator' },
    { id: 'AJAY2005', pass: 'assk@2026', name: 'अजय (VLE ऑपरेटर)', role: 'ASSK Operator' }
  ]
};

// सर्व शासकीय सेवा आणि दाखल्यांची यादी (विवाह नोंदणी दाखल्यासह)
const ASSK_SERVICES = [
  {
    id: 'marriage',
    name: 'विवाह नोंदणी दाखला (Marriage Certificate)',
    shortName: 'विवाह नोंदणी दाखला',
    category: 'certificates',
    categoryLabel: 'विवाह / दाखला',
    tagClass: 'tag-hot',
    icon: '💍',
    fee: 50,
    duration: '५ ते ७ दिवस',
    authority: 'विवाह निबंधक / ग्रामसेवक',
    highlight: true,
    desc: 'महाराष्ट्र विवाह मंडळाचे विनियमन आणि विवाह नोंदणी कायद्यानुसार अधिकृत विवाह नोंदणी प्रमाणपत्र.',
    warning: 'लग्नानंतर शक्य तितक्या लवकर नोंदणी करावी. वर-वधू आणि ३ साक्षीदार यांची ओळखपत्रे व प्रत्यक्ष उपस्थिती आवश्यक लागू शकते.',
    docs: [
      'लग्नपत्रिका (मूळ किंवा झेरॉक्स)',
      'वधू व वर दोघांचे आधार कार्ड आणि वयाचा पुरावा (शाळा सोडल्याचा दाखला / जन्म दाखला)',
      'लग्नाचे २ फोटो आणि दोघांचे पासपोर्ट साईज फोटो',
      '३ साक्षीदारांचे आधार कार्ड / मतदान कार्ड',
      'मंगल कार्यालय / पुजारी यांचे प्रमाणपत्र व चालू घरपट्टी पावती'
    ],
    extraFields: [
      { id: 'groomName', label: 'वराचे पूर्ण नाव (Groom Name)', type: 'text', required: true },
      { id: 'brideName', label: 'वधूचे पूर्ण नाव (Bride Name)', type: 'text', required: true },
      { id: 'marriageDate', label: 'विवाह दिनांक (Marriage Date)', type: 'date', required: true },
      { id: 'marriagePlace', label: 'विवाह स्थळ (Marriage Place)', type: 'text', required: true },
      { id: 'witnessNames', label: 'साक्षीदारांची नावे (किमान ३)', type: 'text', required: false }
    ]
  },
  {
    id: 'birth',
    name: 'जन्म नोंद दाखला (Birth Certificate)',
    shortName: 'जन्म नोंद दाखला',
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-blue',
    icon: '👶',
    fee: 50,
    duration: '३ ते ५ दिवस',
    authority: 'ग्रामपंचायत निबंधक',
    highlight: false,
    desc: 'ग्रामपंचायत कर्नाळ कार्यक्षेत्रात झालेल्या जन्माची अधिकृत नोंद व CRS प्रमाणपत्र.',
    warning: 'CRS QR कोडसह नवीन जन्म दाखला पाहिजे असल्यास १ ते दीड महिना लागू शकतो. जुना दाखला नसल्यास त्याची झेरॉक्स अनिवार्य आहे.',
    docs: [
      'दवाखान्यातील जन्माचा अहवाल / डिस्चार्ज कार्ड',
      'आई आणि वडिलांचे आधार कार्ड',
      'विहित नमुन्यातील अर्ज',
      'जुन्या दाखल्याची झेरॉक्स (उपलब्ध असल्यास)'
    ],
    extraFields: [
      { id: 'childName', label: 'बाळाचे पूर्ण नाव', type: 'text', required: true },
      { id: 'birthDate', label: 'जन्म दिनांक', type: 'date', required: true },
      { id: 'parentsName', label: 'आई व वडिलांचे नाव', type: 'text', required: true },
      { id: 'hospitalName', label: 'जन्म स्थळ / दवाखान्याचे नाव', type: 'text', required: false }
    ]
  },
  {
    id: 'death',
    name: 'मृत्यू नोंद दाखला (Death Certificate)',
    shortName: 'मृत्यू नोंद दाखला',
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-blue',
    icon: '📜',
    fee: 50,
    duration: '३ ते ५ दिवस',
    authority: 'ग्रामपंचायत निबंधक',
    highlight: false,
    desc: 'ग्रामपंचायत कर्नाळ क्षेत्रात झालेल्या मृत्यूची अधिकृत शासकीय नोंद व प्रमाणपत्र.',
    warning: 'नवीन CRS QR कोड दाखला मिळण्यास १ ते दीड महिना लागू शकतो. जुना दाखला नसल्यास झेरॉक्स जोडावी.',
    docs: [
      'डॉक्टरांचे प्रमाणपत्र / मृत्यूचा पास',
      'मयताचे आधार कार्ड',
      'अर्जदाराचे ओळखपत्र',
      'स्मशानभूमीची पावती'
    ],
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
    category: 'certificates',
    categoryLabel: 'दाखला',
    tagClass: 'tag-green',
    icon: '🏠',
    fee: 40,
    duration: '१ ते ३ दिवस',
    authority: 'सरपंच / ग्रामसेवक',
    highlight: false,
    desc: 'अर्जदार कर्नाळ गावातील स्थानिक रहिवासी असल्याचा अधिकृत ग्रामपंचायत पुरावा.',
    warning: '',
    docs: [
      'शिधापत्रिका (Ration Card)',
      'आधार कार्ड किंवा मतदान कार्ड',
      'वीज बिल',
      'चालू वर्षाची घरपट्टी पावती'
    ],
    extraFields: [
      { id: 'wardNo', label: 'वॉर्ड क्र. / गल्ली / परिसर', type: 'text', required: true },
      { id: 'yearsResiding', label: 'वास्तव्य कालावधी (वर्षे)', type: 'text', required: false },
      { id: 'purpose', label: 'दाखला कशासाठी हवा आहे? (उदा. शिक्षण/नोकरी)', type: 'text', required: true }
    ]
  },
  {
    id: 'namuna8',
    name: 'नमुना नं. ८ चा उतारा (Namuna 8 Extract)',
    shortName: 'नमुना नं. ८ चा उतारा',
    category: 'tax',
    categoryLabel: 'कर / उतारा',
    tagClass: 'tag-purple',
    icon: '📋',
    fee: 50,
    duration: '१ दिवस',
    authority: 'ग्रामसेवक',
    highlight: false,
    desc: 'ग्रामपंचायत दप्तरी असलेल्या मालमत्तेची नोंद व कर आकारणीचा अधिकृत उतारा.',
    warning: 'चालू वर्षाची घरपट्टी व पाणीपट्टी थकबाकी नसल्याची खात्री करून घ्यावी.',
    docs: [
      'चालू वर्षाची कर भरल्याची पावती',
      'अर्जदाराचे आधार कार्ड',
      'मालमत्ता / मिळकत क्रमांक'
    ],
    extraFields: [
      { id: 'propertyNo', label: 'मिळकत / मालमत्ता क्रमांक (House No)', type: 'text', required: true },
      { id: 'wardNo', label: 'वॉर्ड क्रमांक', type: 'text', required: false }
    ]
  },
  {
    id: 'yenebaki',
    name: 'येणेबाकी नसल्याचा दाखला (No Dues Certificate)',
    shortName: 'येणेबाकी नसल्याचा दाखला',
    category: 'tax',
    categoryLabel: 'कर / उतारा',
    tagClass: 'tag-purple',
    icon: '✅',
    fee: 30,
    duration: '१ दिवस',
    authority: 'ग्रामसेवक / लिपिक',
    highlight: false,
    desc: 'घरपट्टी आणि पाणीपट्टी पूर्ण भरली असल्याचा अधिकृत येणेबाकी नसल्याचा दाखला.',
    warning: 'कोणतीही ग्रामपंचायत कर थकबाकी शिल्लक असल्यास हा दाखला दिला जाणार नाही.',
    docs: [
      'घरपट्टी भरल्याची मूळ पावती',
      'पाणीपट्टी भरल्याची मूळ पावती',
      'अर्जदाराचे ओळखपत्र / आधार कार्ड'
    ],
    extraFields: [
      { id: 'propertyNo', label: 'मिळकत क्रमांक', type: 'text', required: true },
      { id: 'receiptNo', label: 'शेवटची कर पावती क्र.', type: 'text', required: false }
    ]
  },
  {
    id: 'noc',
    name: 'परवाने व ना-हरकत प्रमाणपत्र (NOC)',
    shortName: 'ना-हरकत दाखला (NOC)',
    category: 'permits',
    categoryLabel: 'परवाना / NOC',
    tagClass: 'tag-blue',
    icon: '🏗️',
    fee: 100,
    duration: '३ ते ७ दिवस',
    authority: 'ग्रामपंचायत मासिक सभा / सरपंच',
    highlight: false,
    desc: 'नवीन बांधकाम, व्यवसाय परवाना, नळ कनेक्शन किंवा वीज मीटरसाठी ना-हरकत प्रमाणपत्र.',
    warning: '',
    docs: [
      'अर्जदाराचे आधार कार्ड व जागेचा ८अ / नमुना ८ उतारा',
      'चालू कर पावती (थकबाकी नसावी)',
      'बांधकाम नकाशा (बांधकाम NOC साठी)'
    ],
    extraFields: [
      { id: 'nocType', label: 'NOC चा प्रकार (उदा. बांधकाम / व्यवसाय / नळ / वीज)', type: 'text', required: true },
      { id: 'propertyNo', label: 'मिळकत / गट क्रमांक', type: 'text', required: true }
    ]
  },
  {
    id: 'other',
    name: 'इतर ग्रामपंचायत दाखले / अर्ज',
    shortName: 'इतर दाखला',
    category: 'permits',
    categoryLabel: 'इतर सेवा',
    tagClass: 'tag-green',
    icon: '📁',
    fee: 50,
    duration: '२ ते ५ दिवस',
    authority: 'ग्रामपंचायत कार्यालय',
    highlight: false,
    desc: 'शौचालय दाखला, हयातीचा दाखला, निराधार शिफारस, ग्रामपंचायत योजना अर्ज व इतर प्रमाणपत्रे.',
    warning: '',
    docs: [
      'अर्जदाराचे आधार कार्ड',
      'संबंधित दाखल्यासाठी लागणारा पुरावा / पावती'
    ],
    extraFields: [
      { id: 'otherTitle', label: 'कोणता दाखला / सेवा हवी आहे?', type: 'text', required: true },
      { id: 'purpose', label: 'तपशील / कारण', type: 'text', required: false }
    ]
  }
];

/* --- Safe HTML Escaping --- */
function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --- Settings --- */
function getSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(ASSK_CONFIG.settingsKey));
    return { ...DEFAULT_SETTINGS, ...(saved || {}) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettings(partial) {
  const next = { ...getSettings(), ...partial };
  localStorage.setItem(ASSK_CONFIG.settingsKey, JSON.stringify(next));
  return next;
}

/* --- Seed Demo Data --- */
function getApplications() {
  let db = [];
  try {
    db = JSON.parse(localStorage.getItem(ASSK_CONFIG.dbKey)) || [];
  } catch {
    db = [];
  }
  if (!Array.isArray(db) || db.length === 0) {
    const today = new Date().toLocaleDateString('en-IN');
    db = [
      {
        appNo: 'GP-2026-10421',
        serviceId: 'marriage',
        service: 'विवाह नोंदणी दाखला (Marriage Certificate)',
        name: 'रोहित संतोष पाटील',
        mobile: '9822012345',
        address: 'वॉर्ड क्र. २, कर्नाळ',
        utr: '412569874512',
        fee: 50,
        status: 'Pending',
        remarks: '',
        date: today,
        screenshot: '',
        extra: {
          groomName: 'रोहित संतोष पाटील',
          brideName: 'स्नेहा राजेंद्र जाधव',
          marriageDate: '2026-11-22',
          marriagePlace: 'कर्नाळ, ता. मिरज',
          witnessNames: 'अजय कुलकर्णी, विजय शिंदे, सुनील मोहिते'
        }
      },
      {
        appNo: 'GP-2026-10523',
        serviceId: 'birth',
        service: 'जन्म नोंद दाखला (Birth Certificate)',
        name: 'अभिषेक रमेश मोहिते',
        mobile: '9765432109',
        address: 'वॉर्ड क्र. १, कर्नाळ',
        utr: '123456789012',
        fee: 50,
        status: 'Pending',
        remarks: '',
        date: today,
        screenshot: '',
        extra: {
          childName: 'आरव अभिषेक मोहिते',
          birthDate: '2026-10-05',
          parentsName: 'अभिषेक व प्रिया मोहिते',
          hospitalName: 'सांगली जिल्हा रुग्णालय'
        }
      },
      {
        appNo: 'GP-2026-89654',
        serviceId: 'residence',
        service: 'रहिवासी दाखला (Residence Certificate)',
        name: 'कविता संजय पाटील',
        mobile: '9890123456',
        address: 'वॉर्ड क्र. ३, कर्नाळ',
        utr: '564738291045',
        fee: 40,
        status: 'Approved',
        remarks: 'पावती तपासली व दाखला मंजूर.',
        date: today,
        screenshot: '',
        extra: {
          wardNo: 'वॉर्ड क्र. ३',
          yearsResiding: '१८ वर्षे',
          purpose: 'शिक्षण शिष्यवृत्तीसाठी'
        }
      }
    ];
    localStorage.setItem(ASSK_CONFIG.dbKey, JSON.stringify(db));
  }
  return db;
}

function saveApplications(db) {
  localStorage.setItem(ASSK_CONFIG.dbKey, JSON.stringify(db));
}

function getServiceById(id) {
  return ASSK_SERVICES.find(s => s.id === id) || ASSK_SERVICES[0];
}

function generateAppNo() {
  return 'GP-2026-' + Math.floor(10000 + Math.random() * 90000);
}

function addApplication(payload) {
  const db = getApplications();
  const record = {
    appNo: payload.appNo || generateAppNo(),
    serviceId: payload.serviceId,
    service: payload.service,
    name: payload.name,
    mobile: payload.mobile || '',
    address: payload.address || '',
    utr: payload.utr || '',
    fee: Number(payload.fee || 0),
    status: payload.status || 'Pending',
    remarks: payload.remarks || '',
    date: new Date().toLocaleDateString('en-IN'),
    screenshot: payload.screenshot || '',
    extra: payload.extra || {}
  };
  db.push(record);
  saveApplications(db);

  // ऐच्छिक: Google Apps Script जोडलेले असल्यास डेटा तेथेही पाठवा
  if (ASSK_CONFIG.googleScriptUrl) {
    fetch(ASSK_CONFIG.googleScriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record)
    }).catch(() => {});
  }
  return record;
}

/* --- Session Auth --- */
function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem(ASSK_CONFIG.sessionKey) || localStorage.getItem(ASSK_CONFIG.sessionKey));
  } catch {
    return null;
  }
}

function setSession(user, remember) {
  const data = JSON.stringify({ ...user, loginAt: Date.now() });
  sessionStorage.setItem(ASSK_CONFIG.sessionKey, data);
  if (remember) localStorage.setItem(ASSK_CONFIG.sessionKey, data);
}

function clearSession() {
  sessionStorage.removeItem(ASSK_CONFIG.sessionKey);
  localStorage.removeItem(ASSK_CONFIG.sessionKey);
}

/* --- Toast Notification --- */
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

/* --- Mobile Navbar Toggle --- */
function toggleMobileMenu() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.toggle('open');
}

/* --- Status Helper --- */
function statusBadgeHtml(status) {
  if (status === 'Approved') return '<span class="badge badge-approved">✅ मंजूर</span>';
  if (status === 'Rejected') return '<span class="badge badge-rejected">❌ नाकारले</span>';
  return '<span class="badge badge-pending">⏳ प्रलंबित</span>';
}

/* --- Letterhead Generator Template --- */
function buildLetterheadHTML(type, data) {
  const today = new Date().toLocaleDateString('en-IN');
  const s = getSettings();
  let title = 'दाखला / प्रमाणपत्र';
  let body = '';

  if (type === 'marriage') {
    title = 'विवाह नोंदणी शिफारस / प्रमाणपत्र मसुदा';
    body = `
      प्रमाणित करण्यात येते की, वर <strong>${escHtml(data.groomName || data.name || '____________')}</strong>
      आणि वधू <strong>${escHtml(data.brideName || '____________')}</strong> यांचा शुभविवाह
      दिनांक <strong>${escHtml(data.marriageDate || '____/____/२०२६')}</strong> रोजी
      <strong>${escHtml(data.marriagePlace || 'कर्नाळ, ता. मिरज')}</strong> येथे संपन्न झाला आहे.
      याबाबतची नोंद ग्रामपंचायत कर्नाळ येथील विवाह नोंदणी रजिस्टरमध्ये
      अर्ज क्र. <strong>${escHtml(data.appNo || 'GP-2026-____')}</strong> अन्वये तपासण्यात आली आहे.
      <br>साक्षीदारांची नावे: <strong>${escHtml(data.witnessNames || '१) ______, २) ______, ३) ______')}</strong>.
      <br>हा दाखला अर्जदाराच्या विनंतीवरून अधिकृत कामासाठी देण्यात येत आहे.
    `;
  } else if (type === 'residence') {
    title = 'रहिवासी दाखला (Residence Certificate)';
    body = `
      सरपंच / ग्रामसेवक, <strong>${escHtml(s.panchayatName)}</strong> यांच्या वतीने प्रमाणित करण्यात येते की,
      श्री. / सौ. / कु. <strong>${escHtml(data.name || '____________')}</strong>,
      रा. <strong>${escHtml(data.address || data.wardNo || 'कर्नाळ, ता. मिरज, जि. सांगली')}</strong>
      हे या गावचे कायमचे रहिवासी असून त्यांचे वास्तव्य सुमारे
      <strong>${escHtml(data.yearsResiding || '____')}</strong> पासून येथे आहे.
      हा दाखला <strong>${escHtml(data.purpose || 'शासकीय / शैक्षणिक')}</strong> कामासाठी देण्यात येत आहे.
    `;
  } else if (type === 'yenebaki') {
    title = 'येणेबाकी नसल्याचा दाखला (No Dues Certificate)';
    body = `
      प्रमाणित करण्यात येते की, श्री. / सौ. <strong>${escHtml(data.name || '____________')}</strong>,
      मिळकत क्रमांक <strong>${escHtml(data.propertyNo || '______')}</strong>,
      रा. कर्नाळ, ता. मिरज, जि. सांगली यांच्या नावे ग्रामपंचायत कर्नाळची चालू वर्षाची
      घरपट्टी व पाणीपट्टी पूर्ण भरलेली असून आज रोजी कोणतीही येणेबाकी शिल्लक नाही.
      (शेवटची पावती क्र.: <strong>${escHtml(data.receiptNo || '______')}</strong>).
    `;
  } else {
    title = data.service || 'ग्रामपंचायत प्रमाणपत्र मसुदा';
    body = `
      प्रमाणित करण्यात येते की, श्री. / सौ. <strong>${escHtml(data.name || '____________')}</strong>,
      रा. <strong>${escHtml(data.address || 'कर्नाळ, ता. मिरज, जि. सांगली')}</strong>
      यांच्या अर्ज क्र. <strong>${escHtml(data.appNo || 'GP-2026-____')}</strong> अन्वये
      <strong>${escHtml(data.service || 'सदर सेवेसाठी')}</strong> नोंद तपासण्यात आली असून
      योग्य त्या कागदपत्रांच्या आधारे सदर दाखला देण्यात येत आहे.
    `;
  }

  return `
    <div class="letterhead-sheet">
      <div class="lh-header">
        <p style="font-weight:700; color:#ea580c;">महाराष्ट्र शासन • आपले सरकार सेवा केंद्र (ASSK)</p>
        <h2>🏛️ ${escHtml(s.panchayatName)}</h2>
        <p>${escHtml(s.address)} | ईमेल: ${escHtml(s.email)} | फोन: ${escHtml(s.phone)}</p>
      </div>
      <div class="lh-meta">
        <span>जावक क्र.: ASSK/कर्नाळ/२०२६/${escHtml((data.appNo || '001').slice(-4))}</span>
        <span>दिनांक: ${escHtml(today)}</span>
      </div>
      <div class="lh-title">${title}</div>
      <div class="lh-body">${body}</div>
      <div class="lh-sign">
        <div>
          <br>_______________________<br>
          ग्रामपंचायत शिक्का
        </div>
        <div>
          <br>_______________________<br>
          ग्रामसेवक / सरपंच<br>
          <span style="font-weight:500; font-size:13px;">${escHtml(s.panchayatName)}</span>
        </div>
      </div>
      <p style="margin-top:26px; font-size:12px; color:#64748b; text-align:center;">
        (हा संगणकीकृत मसुदा आहे. अंतिम अधिकृत सही व शिक्क्याशिवाय ग्राह्य धरू नये.)
      </p>
    </div>
  `;
}
