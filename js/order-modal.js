/* ============================================================
   ORDER MODAL — multi-step: details → upload → payment → success
   ============================================================ */

let currentSvc = null;
let currentStep = 0;
let uploadedFiles = [];
let formData = { name: '', phone: '', email: '', note: '' };
let payMethod = 'upi';

function openOrderModal(svcId) {
  currentSvc = SERVICES.find(s => s.id === svcId);
  currentStep = 0;
  uploadedFiles = [];
  formData = { name: '', phone: '', email: '', note: '' };
  payMethod = 'upi';
  document.getElementById('orderModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
  renderModalStep();
}

function closeModal() {
  document.getElementById('orderModal').style.display = 'none';
  document.body.style.overflow = '';
}

function renderModalStep() {
  const tag = document.getElementById('modalSvcTag');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');

  tag.textContent = `${currentSvc.icon} ${currentSvc.name.toUpperCase()}`;

  const dots = `<div class="progress-dots">${[0,1,2].map(i => `<div class="progress-dot${i <= currentStep ? ' done' : ''}"></div>`).join('')}</div>`;

  if (currentStep === 0) {
    title.textContent = 'Your Details';
    body.innerHTML = `
      ${dots}
      <div class="form-group">
        <label class="form-label">Full Name *</label>
        <input class="form-input" id="fName" placeholder="Your full name" value="${formData.name}" />
      </div>
      <div class="form-group">
        <label class="form-label">Mobile Number *</label>
        <input class="form-input" id="fPhone" placeholder="+91 XXXXX XXXXX" value="${formData.phone}" />
      </div>
      <div class="form-group">
        <label class="form-label">Email Address *</label>
        <input class="form-input" id="fEmail" placeholder="your@email.com" value="${formData.email}" />
      </div>
      <div class="form-group">
        <label class="form-label">Additional Note</label>
        <textarea class="form-input" id="fNote" rows="3" placeholder="Any specific instructions..." style="resize:vertical">${formData.note}</textarea>
      </div>
      <button class="btn btn-royal btn-block" onclick="goToUpload()">Upload Documents →</button>
    `;
  } else if (currentStep === 1) {
    title.textContent = 'Upload Documents';
    body.innerHTML = `
      ${dots}
      ${currentSvc.docs.length ? `
      <p style="font-size:12.5px;color:var(--muted);margin-bottom:14px;font-weight:600">REQUIRED DOCUMENTS:</p>
      <div style="margin-bottom:18px">
        ${currentSvc.docs.map(d => `<div class="svc-doc-item" style="margin-bottom:6px;font-size:13px">${d}</div>`).join('')}
      </div>` : ''}
      <div class="upload-zone" onclick="document.getElementById('fileInput').click()">
        <input type="file" id="fileInput" multiple hidden accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onchange="handleFileSelect(event)" />
        <div style="font-size:32px;margin-bottom:8px">📎</div>
        <div style="font-size:13.5px;color:var(--muted)">Click to upload documents</div>
        <div style="font-size:11px;color:#B5A88E;margin-top:4px">PDF, JPG, PNG, DOC — Max 10MB each</div>
      </div>
      <div id="uploadedList">${renderUploadedList()}</div>
      <div style="display:flex;gap:10px;margin-top:20px">
        <button class="btn btn-outline" onclick="goToStep(0)">← Back</button>
        <button class="btn btn-royal" style="flex:1" onclick="goToPayment()">Review & Pay →</button>
      </div>
    `;
  } else if (currentStep === 2) {
    title.textContent = 'Secure Payment';
    const fee = Math.round(currentSvc.price * 0.02);
    const total = currentSvc.price + fee;
    body.innerHTML = `
      ${dots}
      <div style="background:var(--cream-deep);border-radius:10px;padding:18px;margin-bottom:20px">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);padding:4px 0"><span>Service</span><span>${currentSvc.name}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);padding:4px 0"><span>Customer</span><span>${formData.name}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);padding:4px 0"><span>Documents</span><span>${uploadedFiles.length} uploaded</span></div>
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted);padding:4px 0"><span>Processing Fee</span><span>₹${fee}</span></div>
        <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:700;color:var(--navy);padding-top:10px;margin-top:6px;border-top:1px dashed rgba(122,31,43,0.2)"><span>Total</span><span>₹${total}</span></div>
      </div>
      <p style="font-size:11px;font-weight:700;color:var(--gold-dark);letter-spacing:1px;text-transform:uppercase;margin-bottom:12px">Payment Method</p>
      <div class="pay-method-grid" id="payGrid">
        ${renderPayMethods()}
      </div>
      <div style="font-size:10.5px;color:#B5A88E;margin-bottom:18px;display:flex;align-items:center;gap:6px">🔒 Secured by Razorpay · SSL Encrypted · PCI DSS Compliant</div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-outline" onclick="goToStep(1)">← Back</button>
        <button class="btn btn-gold" style="flex:1" id="payBtn" onclick="processPay(${total})">Pay ₹${total} Securely →</button>
      </div>
    `;
  } else if (currentStep === 3) {
    title.textContent = 'Order Confirmed';
    const orderId = 'UT' + Date.now().toString().slice(-6);
    body.innerHTML = `
      <div style="text-align:center;padding:10px 0">
        <div style="font-size:52px;margin-bottom:14px">🎉</div>
        <h2 style="font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:700;color:var(--navy);margin-bottom:10px">Order Placed Successfully!</h2>
        <p style="font-size:13.5px;color:var(--muted);line-height:1.8;margin-bottom:18px">Your <strong>${currentSvc.name}</strong> request is received.<br/>We'll process it within 24 hours.</p>
        <div style="background:rgba(201,162,75,0.12);border:1px solid rgba(201,162,75,0.4);border-radius:8px;padding:10px 22px;display:inline-block;font-weight:700;color:var(--gold-dark);letter-spacing:1px;margin-bottom:20px">${orderId}</div>
        <p style="font-size:12px;color:var(--muted);margin-bottom:22px">Updates via WhatsApp & Email. Completed documents shared digitally.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-royal" onclick="closeModal()">Done</button>
          <a href="https://wa.me/919876543210" target="_blank" class="btn" style="background:#25D366;color:#fff">💬 WhatsApp</a>
        </div>
      </div>
    `;
  }
}

function renderUploadedList() {
  return uploadedFiles.map((f, i) => `
    <div style="display:flex;align-items:center;gap:10px;background:rgba(31,92,77,0.07);border:1px solid rgba(31,92,77,0.2);border-radius:8px;padding:10px 14px;margin-top:8px">
      <span>📄</span>
      <span style="font-size:12.5px;color:var(--emerald);flex:1">${f}</span>
      <button onclick="removeFile(${i})" style="background:none;color:var(--muted);font-size:14px">✕</button>
    </div>
  `).join('');
}

function handleFileSelect(e) {
  Array.from(e.target.files).forEach(f => uploadedFiles.push(f.name));
  document.getElementById('uploadedList').innerHTML = renderUploadedList();
}

function removeFile(i) {
  uploadedFiles.splice(i, 1);
  document.getElementById('uploadedList').innerHTML = renderUploadedList();
}

function renderPayMethods() {
  const methods = [
    { id: 'upi', icon: '📱', label: 'UPI / QR' },
    { id: 'card', icon: '💳', label: 'Card' },
    { id: 'netbank', icon: '🏦', label: 'Net Banking' },
    { id: 'wallet', icon: '👜', label: 'Wallet' },
  ];
  return methods.map(m => `
    <div class="pay-method${payMethod === m.id ? ' selected' : ''}" onclick="selectPayMethod('${m.id}')">
      <div style="font-size:22px;margin-bottom:6px">${m.icon}</div>
      <div style="font-size:11px;font-weight:700;color:var(--muted)">${m.label}</div>
    </div>
  `).join('');
}

function selectPayMethod(id) {
  payMethod = id;
  document.getElementById('payGrid').innerHTML = renderPayMethods();
}

function goToStep(step) { currentStep = step; renderModalStep(); }

function goToUpload() {
  const name = document.getElementById('fName').value.trim();
  const phone = document.getElementById('fPhone').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  if (!name || !phone || !email) { alert('Please fill all required fields.'); return; }
  formData = { name, phone, email, note: document.getElementById('fNote').value };
  goToStep(1);
}

function goToPayment() { goToStep(2); }

function processPay(total) {
  const btn = document.getElementById('payBtn');
  btn.textContent = 'Processing...';
  btn.disabled = true;
  setTimeout(() => {
    goToStep(3);
    setTimeout(() => showToast('✅ Order confirmed! Track it anytime from My Dashboard.'), 600);
  }, 1400);
}
