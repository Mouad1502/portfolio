// ===== Fake Supplier Contracts =====
const contracts = [
    {
        id: "CTR-2025-001",
        title: "Brake System Supply Agreement",
        supplier: "EuroBrakes GmbH",
        type: "Component Supply",
        date: "2025-01-15",
        value: "€4.2M",
        duration: "36 months",
        icon: "🛞",
        riskLevel: "medium",
        riskScore: 58,
        sections: [
            {
                title: "1. SCOPE OF SUPPLY",
                content: "EuroBrakes GmbH (hereinafter \"Supplier\") agrees to supply Stellantis N.V. (hereinafter \"Buyer\") with front and rear brake assemblies, including disc brake pads, ventilated rotors, calipers, and hydraulic lines, for the following vehicle platforms: Peugeot 3008 (P84), Citroën C5 Aircross (C84), and Opel Grandland (P1S). Annual volume commitment: 240,000 front assemblies and 240,000 rear assemblies, with a ±15% volume flexibility clause."
            },
            {
                title: "2. PRICING AND PAYMENT TERMS",
                content: "Unit pricing: Front brake assembly — €42.80/unit; Rear brake assembly — €38.50/unit. Prices are fixed for the first 18 months of the contract period. After the initial period, pricing shall be subject to annual renegotiation based on raw material index (steel, cast iron) fluctuations exceeding ±5%. Payment terms: Net 60 days from invoice date. Early payment discount: 2% if paid within 15 days.",
                highlight: "payment",
                risk: "medium"
            },
            {
                title: "3. QUALITY REQUIREMENTS",
                content: "All supplied components must comply with IATF 16949:2016 quality management standards. Defect rate must not exceed 50 PPM (parts per million). Supplier shall maintain PPAP (Production Part Approval Process) Level 3 documentation for all components. Any quality escape resulting in a field recall shall be the full financial responsibility of the Supplier, including warranty costs, logistics, and consequential damages."
            },
            {
                title: "4. DELIVERY AND LOGISTICS",
                content: "Delivery schedule: JIT (Just-In-Time) delivery to Stellantis Sochaux plant (Plant Code: FR-SOC-01) and Rüsselsheim plant (Plant Code: DE-RUS-01). Lead time: 5 business days from EDI order receipt. Minimum order quantity: 500 units per SKU. Supplier must maintain a 2-week safety stock at a consignment warehouse within 50km of each receiving plant."
            },
            {
                title: "5. LIABILITY AND INDEMNIFICATION",
                content: "Supplier's total aggregate liability under this Agreement shall not exceed 150% of the annual contract value (€6.3M). Supplier shall indemnify Buyer against all claims arising from product defects, including personal injury and property damage. Supplier must maintain product liability insurance with a minimum coverage of €10M per occurrence and €20M aggregate. Insurance certificates must be provided annually.",
                highlight: "liability",
                risk: "high"
            },
            {
                title: "6. TERMINATION",
                content: "Either party may terminate this Agreement with 12 months' written notice. Buyer may terminate immediately in cases of: (a) material breach not cured within 30 days of notice, (b) Supplier insolvency or bankruptcy filing, (c) quality defect rate exceeding 200 PPM for two consecutive months, or (d) failure to meet delivery schedules for 3 consecutive weeks. Upon termination, Supplier must continue supply for a transition period of up to 6 months at existing pricing.",
                highlight: "termination",
                risk: "medium"
            },
            {
                title: "7. INTELLECTUAL PROPERTY",
                content: "All tooling and molds purchased by Buyer for the purpose of this Agreement remain the exclusive property of Buyer. Supplier is granted a non-exclusive license to use Buyer's technical specifications solely for the purpose of fulfilling this Agreement. Any improvements or innovations developed by Supplier during the course of supply shall be jointly owned."
            },
            {
                title: "8. GOVERNING LAW",
                content: "This Agreement shall be governed by and construed in accordance with the laws of France. Any disputes arising from this Agreement shall be resolved through arbitration under ICC rules, with the seat of arbitration in Paris, France. The language of arbitration proceedings shall be English."
            }
        ],
        summary: "This is a <strong>36-month component supply agreement</strong> with EuroBrakes GmbH valued at <strong>€4.2M</strong> for brake assemblies across three Stellantis platforms. The contract includes a ±15% volume flexibility clause and fixed pricing for 18 months with raw material index adjustments thereafter.\n\nKey concerns include the <strong>liability cap at 150% of annual value</strong> which may be insufficient for high-severity recall scenarios, and the <strong>60-day payment terms</strong> which are standard but could be negotiated to Net 45 for better cash flow management.",
        clauses: [
            { type: "Payment Terms", text: "Net 60 days from invoice date. 2% early payment discount within 15 days.", confidence: 97 },
            { type: "Liability Cap", text: "Total aggregate liability not to exceed 150% of annual contract value (€6.3M).", confidence: 95 },
            { type: "Termination Notice", text: "12 months written notice required. Immediate termination for material breach, insolvency, or quality failures.", confidence: 94 },
            { type: "Quality Standard", text: "IATF 16949:2016 compliance required. Maximum defect rate: 50 PPM.", confidence: 98 },
            { type: "Volume Flexibility", text: "±15% volume flexibility on 240,000 annual units per assembly type.", confidence: 92 },
            { type: "IP Ownership", text: "Buyer retains tooling/mold ownership. Joint ownership of innovations.", confidence: 90 }
        ],
        riskFlags: [
            { level: "high", text: "Liability cap of 150% may be insufficient for multi-platform recall scenarios involving brake safety components" },
            { level: "medium", text: "60-day payment terms above industry avg (45 days) — impacts working capital by ~€350K" },
            { level: "medium", text: "12-month termination notice period is long — consider negotiating to 6 months with cause" },
            { level: "low", text: "Joint IP ownership of improvements could limit exclusive competitive advantage" }
        ],
        terms: [
            { label: "Contract Value", value: "€4.2M" },
            { label: "Unit Price (Front)", value: "€42.80" },
            { label: "Unit Price (Rear)", value: "€38.50" },
            { label: "Payment Terms", value: "Net 60" },
            { label: "Insurance Min", value: "€10M/occ" },
            { label: "Volume/Year", value: "480K units" }
        ]
    },
    {
        id: "CTR-2025-002",
        title: "Electronics Module Supply Agreement",
        supplier: "TechDrive Electronics S.A.",
        type: "Electronics Supply",
        date: "2024-11-20",
        value: "€8.7M",
        duration: "48 months",
        icon: "⚡",
        riskLevel: "high",
        riskScore: 74,
        sections: [
            {
                title: "1. SCOPE OF SUPPLY",
                content: "TechDrive Electronics S.A. (hereinafter \"Supplier\") shall supply Stellantis N.V. (hereinafter \"Buyer\") with Engine Control Units (ECUs), Body Control Modules (BCMs), and ADAS Sensor Processing Units for all EMP2 platform vehicles. Annual volume: 180,000 ECUs, 180,000 BCMs, and 120,000 ADAS units. Supplier shall ensure backward compatibility with software versions deployed across all MY2024-MY2027 vehicles."
            },
            {
                title: "2. PRICING AND PAYMENT TERMS",
                content: "ECU unit price: €78.00; BCM unit price: €54.00; ADAS unit price: €125.00. Annual price reduction target: 3% year-over-year. Prices subject to semiconductor index adjustment if global ASP fluctuation exceeds ±8%. Payment terms: Net 90 days from goods receipt. No early payment discount offered. Tooling investment of €1.2M to be amortized over the first 24 months and borne entirely by the Supplier.",
                highlight: "payment",
                risk: "high"
            },
            {
                title: "3. SEMICONDUCTOR SOURCING",
                content: "Supplier shall maintain dual-source agreements for all critical semiconductor components (MCUs, power management ICs, communication controllers). In the event of allocation constraints, Supplier must prioritize Buyer orders based on the allocation protocol defined in Appendix C. Supplier shall maintain a minimum 8-week semiconductor buffer stock. Failure to secure allocation resulting in line stoppage shall incur penalties of €50,000 per production hour lost.",
                highlight: "liability",
                risk: "high"
            },
            {
                title: "4. SOFTWARE AND CYBERSECURITY",
                content: "All supplied ECUs and BCMs must comply with UN Regulation R155 (cybersecurity) and R156 (software updates). Supplier shall provide OTA (Over-The-Air) update capability for all units. Software vulnerability patches must be deployed within 72 hours of CVE identification for critical severity issues. Supplier shall maintain ISO/SAE 21434 certification throughout the contract period."
            },
            {
                title: "5. WARRANTY AND LIABILITY",
                content: "Product warranty: 5 years or 150,000 km, whichever comes first. Extended warranty coverage for ADAS components: 8 years or 200,000 km. Supplier's maximum liability: 200% of total contract value (€17.4M). Consequential damages including vehicle recall costs, dealer labor, customer compensation, and regulatory fines are explicitly included in the liability scope. Supplier must carry professional indemnity insurance of €25M minimum.",
                highlight: "liability",
                risk: "medium"
            },
            {
                title: "6. TERMINATION AND LAST-TIME BUY",
                content: "Either party may terminate with 18 months' notice. Upon termination, Supplier must offer a last-time buy opportunity with a minimum 5-year aftermarket supply guarantee at contract pricing plus a maximum 10% premium. Buyer may immediately terminate if Supplier fails to meet cybersecurity compliance requirements. Transition support: Supplier must provide full technical documentation and validation test suites to successor supplier within 90 days.",
                highlight: "termination",
                risk: "medium"
            },
            {
                title: "7. CHANGE MANAGEMENT",
                content: "Any component or process change requires 6-month advance notification and written approval from Buyer's Quality Engineering team. Unauthorized changes resulting in product nonconformance shall void the limitation of liability clause. Supplier shall bear all costs associated with re-validation, re-certification, and any resulting supply disruption."
            },
            {
                title: "8. GOVERNING LAW AND DISPUTE RESOLUTION",
                content: "This Agreement shall be governed by Dutch law. Disputes shall first be referred to mediation. If mediation fails within 60 days, disputes shall be resolved by arbitration under UNCITRAL rules with the seat in The Hague, Netherlands."
            }
        ],
        summary: "This is a <strong>48-month electronics supply agreement</strong> with TechDrive Electronics S.A. valued at <strong>€8.7M</strong> for ECUs, BCMs, and ADAS processing units across the EMP2 platform. This is a high-risk contract due to semiconductor dependency and cybersecurity compliance requirements.\n\nThe <strong>Net 90 payment terms</strong> are significantly above industry standard and should be renegotiated. The <strong>€50,000/hour line stoppage penalty</strong> is a strong protective clause but should be validated against actual downtime cost models. The liability scope explicitly including consequential damages is favorable for the Buyer.",
        clauses: [
            { type: "Payment Terms", text: "Net 90 days from goods receipt. No early payment discount. Tooling €1.2M amortized over 24 months.", confidence: 96 },
            { type: "Line Stop Penalty", text: "€50,000 per production hour lost due to allocation failure.", confidence: 94 },
            { type: "Liability Cap", text: "200% of total contract value (€17.4M). Consequential damages explicitly included.", confidence: 97 },
            { type: "Cybersecurity SLA", text: "72-hour CVE patch deployment for critical issues. UN R155/R156 compliance required.", confidence: 93 },
            { type: "Termination Notice", text: "18 months notice. Last-time buy with 5-year aftermarket guarantee at +10% max premium.", confidence: 95 },
            { type: "Warranty Period", text: "5yr/150K km standard. 8yr/200K km for ADAS components.", confidence: 98 }
        ],
        riskFlags: [
            { level: "high", text: "Net 90 payment terms — 2x industry standard, significant working capital impact (~€2.1M tied up)" },
            { level: "high", text: "Semiconductor dual-sourcing requirement may not prevent allocation crises in severe shortage scenarios" },
            { level: "medium", text: "18-month termination notice with 5-year aftermarket obligation creates long supplier dependency" },
            { level: "medium", text: "72-hour cybersecurity patch SLA may be challenging for ADAS hardware-level vulnerabilities" },
            { level: "low", text: "3% annual price reduction target may be aggressive given semiconductor market volatility" }
        ],
        terms: [
            { label: "Contract Value", value: "€8.7M" },
            { label: "ECU Price", value: "€78.00" },
            { label: "ADAS Price", value: "€125.00" },
            { label: "Payment Terms", value: "Net 90" },
            { label: "Penalty Rate", value: "€50K/hr" },
            { label: "Insurance Min", value: "€25M" }
        ]
    },
    {
        id: "CTR-2025-003",
        title: "Interior Trim & Seating Supply",
        supplier: "ComfortTech Industries Ltd.",
        type: "Interior Components",
        date: "2025-03-01",
        value: "€3.1M",
        duration: "24 months",
        icon: "🪑",
        riskLevel: "low",
        riskScore: 28,
        sections: [
            {
                title: "1. SCOPE OF SUPPLY",
                content: "ComfortTech Industries Ltd. (hereinafter \"Supplier\") shall supply Stellantis N.V. (hereinafter \"Buyer\") with complete front seat assemblies, rear bench assemblies, and dashboard trim panels for the Fiat Ducato (290 platform). Annual volume: 85,000 front seat sets, 85,000 rear bench units, and 85,000 trim panel sets. All materials must meet Stellantis Standard ST-MAT-42 for flammability, VOC emissions, and UV resistance."
            },
            {
                title: "2. PRICING AND PAYMENT TERMS",
                content: "Front seat assembly: €185.00/set; Rear bench: €120.00/unit; Dashboard trim panel set: €95.00/set. Prices fixed for 12 months, then subject to mutual negotiation. Raw material adjustments limited to foam (polyurethane) and textile indices only, capped at ±3% per annum. Payment terms: Net 45 days from invoice date. 1.5% early payment discount if paid within 10 days.",
                highlight: "payment",
                risk: "low"
            },
            {
                title: "3. QUALITY AND TESTING",
                content: "All seat assemblies must pass ECE R14 (seat belt anchorage), ECE R17 (seat strength), and ECE R25 (headrest) regulatory testing. Supplier shall perform 100% inspection on critical safety welds and provide certificates of conformity with each shipment. Defect rate target: 30 PPM. Supplier must maintain ISO 9001:2015 and IATF 16949:2016 certifications."
            },
            {
                title: "4. DELIVERY TERMS",
                content: "Delivery: FOB Supplier's facility in Coventry, UK. Transit time to Stellantis Atessa plant (Italy): 5-7 business days via road freight. Supplier shall provide EDI integration (EDIFACT DELFOR/DELJIT) for call-off schedules. Buffer stock requirement: 10 days of average weekly demand, maintained at Supplier's facility. All packaging must comply with Stellantis reusable container standard PK-STD-08."
            },
            {
                title: "5. WARRANTY AND LIABILITY",
                content: "Product warranty: 3 years or 100,000 km. Supplier's liability is limited to the direct cost of replacement parts and reasonable installation labor. Total aggregate liability: 100% of annual contract value (€3.1M). Supplier shall maintain product liability insurance of €5M per occurrence. Force majeure clause applies to natural disasters, war, pandemic, and government sanctions.",
                highlight: "liability",
                risk: "low"
            },
            {
                title: "6. TERMINATION",
                content: "Either party may terminate with 6 months' written notice. Material breach cure period: 45 days. Upon termination, Supplier must fulfill all outstanding orders and provide a 12-month aftermarket supply guarantee at contract pricing. No termination fee applies if notice period is respected.",
                highlight: "termination",
                risk: "low"
            },
            {
                title: "7. SUSTAINABILITY",
                content: "Supplier commits to using minimum 25% recycled content in foam materials by 2026. Carbon footprint reporting required quarterly using Stellantis Supplier Sustainability Dashboard. Supplier shall achieve EcoVadis Silver rating or equivalent within 12 months of contract start. Non-compliance may result in contract review but not automatic termination."
            },
            {
                title: "8. GOVERNING LAW",
                content: "This Agreement shall be governed by English law. Disputes shall be resolved by the courts of England and Wales, with London as the exclusive jurisdiction."
            }
        ],
        summary: "This is a <strong>24-month interior components supply agreement</strong> with ComfortTech Industries Ltd. valued at <strong>€3.1M</strong> for seat assemblies and trim panels for the Fiat Ducato platform. This is a <strong>low-risk contract</strong> with well-balanced terms.\n\nPayment terms of <strong>Net 45 days</strong> are at industry standard with a reasonable early payment discount. Liability is appropriately scoped to direct costs, the termination notice of 6 months is reasonable, and sustainability commitments are present without punitive enforcement. Overall, this contract represents standard procurement best practices.",
        clauses: [
            { type: "Payment Terms", text: "Net 45 days from invoice. 1.5% discount within 10 days. Raw material cap ±3%.", confidence: 98 },
            { type: "Liability Cap", text: "Limited to 100% of annual contract value (€3.1M). Direct costs only.", confidence: 96 },
            { type: "Termination Notice", text: "6 months written notice. 45-day breach cure period. 12-month aftermarket guarantee.", confidence: 95 },
            { type: "Quality Standard", text: "ISO 9001 + IATF 16949. ECE R14/R17/R25 compliance. 30 PPM defect target.", confidence: 97 },
            { type: "Sustainability", text: "25% recycled content by 2026. EcoVadis Silver within 12 months.", confidence: 91 },
            { type: "Force Majeure", text: "Covers natural disasters, war, pandemic, and sanctions.", confidence: 94 }
        ],
        riskFlags: [
            { level: "low", text: "Standard liability terms — 100% annual value cap with direct costs only is appropriate for non-safety-critical interior components" },
            { level: "low", text: "6-month termination notice with 45-day cure period provides adequate flexibility" },
            { level: "medium", text: "UK-based supplier post-Brexit — monitor customs and regulatory alignment for potential delays" }
        ],
        terms: [
            { label: "Contract Value", value: "€3.1M" },
            { label: "Seat Price", value: "€185/set" },
            { label: "Trim Price", value: "€95/set" },
            { label: "Payment Terms", value: "Net 45" },
            { label: "Insurance Min", value: "€5M/occ" },
            { label: "Volume/Year", value: "85K sets" }
        ]
    }
];

// ===== DOM Elements =====
const contractList = document.getElementById('contractList');
const emptyState = document.getElementById('emptyState');
const contractView = document.getElementById('contractView');
const contractTitle = document.getElementById('contractTitle');
const contractType = document.getElementById('contractType');
const contractDate = document.getElementById('contractDate');
const contractValue = document.getElementById('contractValue');
const contractText = document.getElementById('contractText');
const analyzeBtn = document.getElementById('analyzeBtn');
const analysisPanel = document.getElementById('analysisPanel');
const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressStatus = document.getElementById('progressStatus');

let currentContract = null;
let isAnalyzing = false;

// ===== Initialize Contract List =====
function initContractList() {
    contracts.forEach((contract, idx) => {
        const item = document.createElement('div');
        item.className = 'contract-item';
        item.dataset.idx = idx;
        item.innerHTML = `
            <div class="contract-item-title">
                <span class="item-icon">${contract.icon}</span>
                ${contract.title}
            </div>
            <div class="contract-item-meta">
                <span>${contract.supplier}</span>
                <span class="contract-item-value">${contract.value}</span>
            </div>
        `;
        item.addEventListener('click', () => selectContract(idx));
        contractList.appendChild(item);
    });
}

// ===== Select Contract =====
function selectContract(idx) {
    if (isAnalyzing) return;

    currentContract = contracts[idx];

    // Update active state
    document.querySelectorAll('.contract-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`.contract-item[data-idx="${idx}"]`).classList.add('active');

    // Show contract view
    emptyState.style.display = 'none';
    contractView.style.display = 'flex';
    analysisPanel.style.display = 'none';
    progressContainer.style.display = 'none';

    // Populate header
    contractTitle.textContent = currentContract.title;
    contractType.textContent = currentContract.type;
    contractDate.textContent = currentContract.date;
    contractValue.textContent = currentContract.value;

    // Populate contract text
    contractText.innerHTML = '';
    currentContract.sections.forEach(section => {
        const sectionEl = document.createElement('div');
        const hasHighlight = section.highlight;
        const riskClass = section.risk ? `risk-${section.risk}` : '';

        if (hasHighlight) {
            sectionEl.innerHTML = `
                <h4>${section.title}</h4>
                <div class="clause-highlight ${riskClass}">
                    <p>${section.content}</p>
                </div>
            `;
        } else {
            sectionEl.innerHTML = `
                <h4>${section.title}</h4>
                <p>${section.content}</p>
            `;
        }
        contractText.appendChild(sectionEl);
    });

    // Reset analyze button
    analyzeBtn.disabled = false;
    analyzeBtn.className = 'analyze-btn';
    analyzeBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 0-4 4c0 2 2 3 2 6h4c0-3 2-4 2-6a4 4 0 0 0-4-4z"/><path d="M10 18h4"/><path d="M10 22h4"/></svg>
        <span>Analyze with AI</span>
    `;
}

// ===== Run Analysis =====
analyzeBtn.addEventListener('click', runAnalysis);

async function runAnalysis() {
    if (!currentContract || isAnalyzing) return;
    isAnalyzing = true;
    analyzeBtn.disabled = true;
    analyzeBtn.className = 'analyze-btn analyzing';
    analyzeBtn.innerHTML = `<span>Analyzing...</span>`;

    // Show progress
    progressContainer.style.display = 'block';
    progressFill.style.width = '0%';

    const steps = [
        { progress: 15, text: "Tokenizing contract text..." },
        { progress: 30, text: "Extracting clause boundaries..." },
        { progress: 50, text: "Running LoRA-adapted LLaMA-7B inference..." },
        { progress: 65, text: "Identifying key terms and obligations..." },
        { progress: 80, text: "Assessing risk factors..." },
        { progress: 92, text: "Generating executive summary..." },
        { progress: 100, text: "Analysis complete" }
    ];

    const startTime = performance.now();

    for (const step of steps) {
        progressFill.style.width = step.progress + '%';
        progressStatus.textContent = step.text;
        await sleep(400 + Math.random() * 300);
    }

    const elapsed = ((performance.now() - startTime) / 1000).toFixed(1);

    // Hide progress
    await sleep(300);
    progressContainer.style.display = 'none';

    // Show analysis panel
    showAnalysis(currentContract, elapsed);

    // Update button
    analyzeBtn.className = 'analyze-btn';
    analyzeBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        <span>Analysis Complete</span>
    `;

    isAnalyzing = false;
}

// ===== Show Analysis Results =====
function showAnalysis(contract, elapsed) {
    analysisPanel.style.display = 'flex';

    // Time
    document.getElementById('analysisTime').textContent = `${elapsed}s`;

    // Summary
    document.getElementById('summaryText').innerHTML = contract.summary;

    // Risk Meter
    const riskFill = document.getElementById('riskFill');
    const riskLabel = document.getElementById('riskLabel');
    riskFill.style.width = contract.riskScore + '%';
    riskFill.className = `risk-fill ${contract.riskLevel}`;
    riskLabel.textContent = `${contract.riskScore}% — ${contract.riskLevel.charAt(0).toUpperCase() + contract.riskLevel.slice(1)} Risk`;
    riskLabel.className = `risk-label ${contract.riskLevel}`;

    // Risk Flags
    const riskFlags = document.getElementById('riskFlags');
    riskFlags.innerHTML = '';
    contract.riskFlags.forEach((flag, i) => {
        const flagEl = document.createElement('div');
        flagEl.className = `risk-flag flag-${flag.level}`;
        flagEl.style.animationDelay = `${i * 0.1}s`;
        const icon = flag.level === 'high' ? '⚠️' : flag.level === 'medium' ? '⚡' : '✓';
        flagEl.innerHTML = `
            <span class="risk-flag-icon">${icon}</span>
            <span>${flag.text}</span>
        `;
        riskFlags.appendChild(flagEl);
    });

    // Clauses
    const clausesList = document.getElementById('clausesList');
    clausesList.innerHTML = '';
    contract.clauses.forEach((clause, i) => {
        const clauseEl = document.createElement('div');
        clauseEl.className = 'clause-item';
        clauseEl.style.animationDelay = `${i * 0.08}s`;
        clauseEl.innerHTML = `
            <div class="clause-item-header">
                <span class="clause-type">${clause.type}</span>
                <span class="clause-confidence">${clause.confidence}%</span>
            </div>
            <div class="clause-text">"${clause.text}"</div>
        `;
        clausesList.appendChild(clauseEl);
    });

    // Terms
    const termsGrid = document.getElementById('termsGrid');
    termsGrid.innerHTML = '';
    contract.terms.forEach((term, i) => {
        const termEl = document.createElement('div');
        termEl.className = 'term-item';
        termEl.style.animationDelay = `${i * 0.06}s`;
        termEl.innerHTML = `
            <div class="term-label">${term.label}</div>
            <div class="term-value">${term.value}</div>
        `;
        termsGrid.appendChild(termEl);
    });
}

// ===== Utility =====
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== Init =====
initContractList();
