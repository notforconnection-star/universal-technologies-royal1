/* ============================================================
   SERVICES DATA + RENDER LOGIC
   ============================================================ */

const SERVICES = [
  { id:1, cat:'govt', icon:'🪪', name:'PAN Card Services', desc:'New application, corrections, reprint & Aadhaar linking.', docs:['Aadhaar Copy','Passport Photo','Address Proof'], price:149, time:'Same Day' },
  { id:2, cat:'govt', icon:'📋', name:'Aadhaar Services', desc:'Update address, mobile number & biometric corrections.', docs:['Existing Aadhaar','Address Proof'], price:99, time:'1–2 Days' },
  { id:3, cat:'govt', icon:'🗳️', name:'Voter ID Services', desc:'New voter registration, corrections & Form 6/7/8.', docs:['Age Proof','Address Proof','Passport Photo'], price:99, time:'Same Day' },
  { id:4, cat:'govt', icon:'🛂', name:'Passport Assistance', desc:'Fresh application, renewal, Tatkaal & status tracking.', docs:['Birth Certificate','Aadhaar','Passport Photo'], price:299, time:'2–3 Days' },
  { id:5, cat:'govt', icon:'💰', name:'Income Tax Return (ITR)', desc:'Filing for salaried employees, freelancers & businesses.', docs:['Form 16','PAN Card','Bank Statement'], price:499, time:'1 Day' },
  { id:6, cat:'govt', icon:'📊', name:'GST Registration & Returns', desc:'New GST number registration, monthly & annual returns.', docs:['PAN','Aadhaar','Business Proof'], price:599, time:'2 Days' },
  { id:7, cat:'doc', icon:'📜', name:'Affidavit Services', desc:'Notarized affidavits for all legal & personal purposes.', docs:['ID Proof','Purpose Document'], price:199, time:'Same Day' },
  { id:8, cat:'doc', icon:'🏠', name:'Rent Agreement', desc:'Professional drafting & notarization of rent agreements.', docs:['Owner ID','Tenant ID','Property Details'], price:249, time:'Same Day' },
  { id:9, cat:'doc', icon:'📄', name:'Resume Making', desc:'ATS-optimized, design-forward professional resumes.', docs:['Current Resume / Details'], price:199, time:'Same Day' },
  { id:10, cat:'doc', icon:'🖊️', name:'Online Form Filling', desc:'Government & private sector form filling assistance.', docs:['Required Documents'], price:79, time:'Same Day' },
  { id:11, cat:'doc', icon:'📁', name:'Digital Documentation', desc:'Scanning, formatting, compression & digital archiving.', docs:['Physical Documents'], price:99, time:'Same Day' },
  { id:12, cat:'cafe', icon:'🖥️', name:'Computer Rental', desc:'High-speed PCs available for browsing & work.', docs:[], price:20, time:'Per Hour', cafe:true },
  { id:13, cat:'cafe', icon:'🖨️', name:'Printing & Scanning', desc:'Color & B/W printing, scanning — A4/A3 sizes.', docs:[], price:5, time:'Instant', cafe:true },
  { id:14, cat:'cafe', icon:'📷', name:'Passport Photos', desc:'Instant digital & printed passport-size photos.', docs:[], price:50, time:'Instant', cafe:true },
];

function renderServiceGrid(filter) {
  const grid = document.getElementById('svcGrid');
  const list = filter === 'all' ? SERVICES : SERVICES.filter(s => s.cat === filter);
  grid.innerHTML = list.map(s => `
    <div class="svc-card reveal" style="opacity:1;transform:none">
      <div class="svc-card-top"></div>
      <div class="svc-card-body">
        <div class="svc-icon-wrap">${s.icon}</div>
        <div class="svc-name">${s.name}</div>
        <div class="svc-desc">${s.desc}</div>
        ${s.docs.length ? `
        <div class="svc-docs">
          <div class="svc-doc-title">Documents Required</div>
          ${s.docs.map(d => `<div class="svc-doc-item">${d}</div>`).join('')}
        </div>` : `<div style="margin-bottom:18px;font-size:11px;color:var(--gold-dark);font-weight:600">⏱ ${s.time}</div>`}
        <div class="svc-footer">
          <div><div class="svc-price">₹${s.price}<span class="svc-price-sub"> ${s.cafe ? '/' + s.time.toLowerCase() : 'onwards'}</span></div></div>
          <button class="svc-btn" onclick="openOrderModal(${s.id})">Apply Now</button>
        </div>
      </div>
    </div>
  `).join('');
}
