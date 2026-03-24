// ===== Fake Automotive Document Corpus =====
const documentCorpus = [
    {
        id: "DOC-001",
        source: "Peugeot 3008 Service Manual",
        section: "Maintenance Schedule",
        content: "The Peugeot 3008 equipped with the 1.6 PureTech engine requires an oil change every 20,000 km or 12 months, whichever comes first. Use Total Quartz Ineo First 0W-30 or equivalent fully synthetic oil meeting PSA B71 2312 specification. The oil capacity is 4.2 liters including the filter. The oil filter part number is 1109.CK and must be replaced at every oil change."
    },
    {
        id: "DOC-002",
        source: "Peugeot 3008 Service Manual",
        section: "Engine Specifications",
        content: "The 1.6 PureTech turbocharged engine produces 180 HP at 5,500 RPM and 250 Nm of torque between 1,650 and 4,500 RPM. The engine uses direct fuel injection and features a timing chain rather than a belt. Spark plug replacement interval is every 60,000 km. Coolant should be replaced every 5 years regardless of mileage."
    },
    {
        id: "DOC-003",
        source: "Citroën C5 Aircross Parts Catalog",
        section: "Brake System",
        content: "The Citroën C5 Aircross front brake pads specification: thickness 18.3mm (new), minimum thickness 2mm. Front brake disc diameter is 330mm ventilated. Rear brake pads: thickness 12.5mm (new), minimum 2mm. Rear disc diameter is 290mm solid. OEM part numbers — front pads: 1623192280, rear pads: 1611837280. Brake fluid specification: DOT 4 ESP, replacement interval every 2 years."
    },
    {
        id: "DOC-004",
        source: "Citroën C5 Aircross Technical Guide",
        section: "Suspension System",
        content: "The C5 Aircross features Progressive Hydraulic Cushions (PHC) suspension with hydraulic bump stops. Front suspension is MacPherson strut type, rear is a torsion beam. Shock absorber replacement is recommended when oil leakage is detected or after 80,000 km. Wheel alignment should be checked every 20,000 km or after any suspension work."
    },
    {
        id: "DOC-005",
        source: "Opel Grandland Hybrid Technical Manual",
        section: "Hybrid Battery System",
        content: "The Opel Grandland Hybrid uses a 13.2 kWh lithium-ion battery pack manufactured by Samsung SDI, consisting of 96 cells arranged in 8 modules. The battery operates at 300V nominal voltage. The electric motor produces 110 HP and 320 Nm. Combined system output is 300 HP. The battery can be charged from 0-100% in approximately 1 hour 50 minutes using a 7.4 kW wallbox. Electric-only range is up to 59 km (WLTP). Battery thermal management uses liquid cooling to maintain optimal temperature between 20-35°C."
    },
    {
        id: "DOC-006",
        source: "Opel Grandland Hybrid Service Guide",
        section: "High-Voltage Safety",
        content: "When working on the Opel Grandland Hybrid high-voltage system, the service disconnect plug must be removed and a minimum 10-minute waiting period observed before any work. The battery management system (BMS) monitors cell voltage, temperature, and state of charge. Fault codes P0A00 through P0AFF relate to HV battery issues. The battery warranty covers 8 years or 160,000 km."
    },
    {
        id: "DOC-007",
        source: "Fiat Ducato Commercial Manual",
        section: "Towing & Load Capacity",
        content: "The Fiat Ducato 35 Heavy with 2.2 MultiJet engine has a maximum towing capacity of 2,500 kg (braked trailer). Unbraked trailer limit is 750 kg. Maximum gross vehicle weight is 3,500 kg. Payload capacity ranges from 1,000 to 1,900 kg depending on body style. The tow bar nose weight limit is 100 kg. When towing, engine oil temperature should be monitored and should not exceed 130°C. Recommended tyre pressure when fully loaded: front 400 kPa, rear 475 kPa."
    },
    {
        id: "DOC-008",
        source: "Fiat Ducato Technical Specifications",
        section: "Engine Options",
        content: "The Fiat Ducato is available with 2.2 MultiJet diesel engines in three power levels: 120 HP (310 Nm), 140 HP (350 Nm), and 180 HP (450 Nm). All variants use a 6-speed manual gearbox, with a 9-speed automatic option available on 140 HP and 180 HP models. Fuel tank capacity is 75 liters (standard) or 90 liters (optional). AdBlue tank capacity is 22 liters with refill interval approximately every 15,000 km."
    },
    {
        id: "DOC-009",
        source: "Jeep Compass Diagnostics Guide",
        section: "DPF System",
        content: "The Jeep Compass 1.6 MultiJet diesel engine uses a combined DPF/SCR catalytic converter. DPF regeneration occurs passively during highway driving or actively triggered by the ECU when soot loading exceeds 45%. Diagnostic trouble codes for DPF issues: P2002 (DPF efficiency below threshold), P2463 (DPF soot accumulation), P246B (DPF pressure too high), P2BAD (NOx sensor malfunction). If the DPF warning light appears, a continuous drive of 20+ minutes at 60+ km/h should trigger forced regeneration. Failure to regenerate may require dealer-level forced regeneration using Witech diagnostic tool."
    },
    {
        id: "DOC-010",
        source: "Jeep Compass Owner Manual",
        section: "Dashboard Indicators",
        content: "The DPF indicator light on the Jeep Compass dashboard illuminates amber when the DPF requires regeneration. If the light flashes, immediate dealer attention is required. Additional related warning lights include the MIL (engine check light) which may accompany DPF faults, and the exhaust fluid quality warning which indicates SCR system issues. All warning lights can be read using the Witech or compatible OBD-II diagnostic tool."
    },
    {
        id: "DOC-011",
        source: "Stellantis Powertrain Technical Manual",
        section: "1.5 BlueHDi Engine",
        content: "The 1.5 BlueHDi (DV5R) engine specifications: 130 HP at 3,750 RPM, maximum torque 300 Nm at 1,750 RPM. Cylinder head bolt torque sequence: first pass 20 Nm, second pass 60° angle, third pass 60° angle, fourth pass 60° angle. Connecting rod bolts: 25 Nm + 47° angle (use new bolts). Main bearing caps: 25 Nm + 180° angle. Oil pump mounting bolts: 10 Nm. Injector clamp bolts: 7.5 Nm. Turbo mounting nuts: 25 Nm."
    },
    {
        id: "DOC-012",
        source: "Stellantis Powertrain Technical Manual",
        section: "1.5 BlueHDi Timing",
        content: "The 1.5 BlueHDi engine uses a timing belt with recommended replacement at 150,000 km or 10 years. The timing belt kit includes the belt, tensioner, and idler pulleys. Water pump should be replaced simultaneously. Camshaft timing must be set using Stellantis timing pins (tool ref: 0197-Q and 0197-Q1). Injection timing is electronically controlled and does not require manual adjustment."
    },
    {
        id: "DOC-013",
        source: "Peugeot 3008 Technical Note",
        section: "Transmission Fluid",
        content: "The EAT8 8-speed automatic transmission in the Peugeot 3008 uses Total Fluidmatic DCT MV fluid. The transmission is factory-filled for life, but fluid replacement is recommended at 60,000 km in severe operating conditions. Fluid capacity is 5.6 liters. Drain and refill procedure requires the fluid to be at exactly 45°C, checked via diagnostic tool. Transmission software update should be performed during any fluid service."
    },
    {
        id: "DOC-014",
        source: "Stellantis Parts Cross-Reference",
        section: "Filters",
        content: "Standard replacement filters for Stellantis vehicles: Air filter for 1.5 BlueHDi: 9818997880, replacement every 40,000 km. Cabin filter (activated carbon): 1609998880, replacement every 20,000 km. Fuel filter for BlueHDi engines: 9809721080, replacement every 40,000 km. Oil filter for PureTech engines: 1109.CK, every 20,000 km."
    },
    {
        id: "DOC-015",
        source: "Opel Grandland Safety Manual",
        section: "ADAS Systems",
        content: "The Opel Grandland features Level 2 ADAS including: Adaptive Cruise Control with Stop & Go (radar-based, range 150m), Lane Centering Assist (camera-based), Automatic Emergency Braking (pedestrian and cyclist detection up to 60 km/h), and Driver Attention Monitor. Radar unit calibration is required after windshield replacement. Camera unit is self-calibrating after driving 50 km at speeds above 70 km/h."
    }
];

// ===== Q&A Knowledge Base =====
const qaKnowledge = {
    "oil change": {
        answer: "The <strong>Peugeot 3008</strong> with the 1.6 PureTech engine requires an oil change every <strong>20,000 km or 12 months</strong>, whichever comes first.\n\n<strong>Key specifications:</strong>\n• <strong>Oil type:</strong> Total Quartz Ineo First 0W-30 (PSA B71 2312)\n• <strong>Capacity:</strong> 4.2 liters (including filter)\n• <strong>Filter part number:</strong> 1109.CK\n• The oil filter must be replaced at every oil change.\n\nFor the 1.5 BlueHDi engine variant, the interval is also 20,000 km with a different filter specification (9809721080 for fuel filter).",
        docs: [0, 1, 13],
        latency: 287
    },
    "brake pad": {
        answer: "Here are the <strong>brake pad specifications</strong> for the <strong>Citroën C5 Aircross</strong>:\n\n<strong>Front Brakes:</strong>\n• Pad thickness: 18.3mm (new) — minimum 2mm\n• Disc: 330mm ventilated\n• OEM part number: <code>1623192280</code>\n\n<strong>Rear Brakes:</strong>\n• Pad thickness: 12.5mm (new) — minimum 2mm\n• Disc: 290mm solid\n• OEM part number: <code>1611837280</code>\n\n<strong>Brake Fluid:</strong> DOT 4 ESP, replace every 2 years.\n\nThe C5 Aircross also features Progressive Hydraulic Cushions (PHC) suspension which affects braking feel under heavy loads.",
        docs: [2, 3],
        latency: 245
    },
    "hybrid battery": {
        answer: "The <strong>Opel Grandland Hybrid</strong> battery system specifications:\n\n<strong>Battery Pack:</strong>\n• Capacity: <strong>13.2 kWh</strong> lithium-ion\n• Manufacturer: Samsung SDI\n• Configuration: 96 cells in 8 modules\n• Nominal voltage: 300V\n\n<strong>Performance:</strong>\n• Electric motor: 110 HP / 320 Nm\n• Combined system output: <strong>300 HP</strong>\n• Electric-only range: up to 59 km (WLTP)\n\n<strong>Charging:</strong>\n• 7.4 kW wallbox: 0-100% in ~1h 50min\n• Thermal management: liquid cooling (20-35°C optimal)\n\n<strong>Warranty:</strong> 8 years or 160,000 km.\n\n⚠️ <strong>Safety Note:</strong> High-voltage work requires service disconnect and 10-minute waiting period.",
        docs: [4, 5, 14],
        latency: 312
    },
    "towing capacity": {
        answer: "The <strong>Fiat Ducato 35 Heavy</strong> (2.2 MultiJet) towing specifications:\n\n<strong>Towing Capacity:</strong>\n• Braked trailer: <strong>2,500 kg</strong>\n• Unbraked trailer: 750 kg\n• Tow bar nose weight: 100 kg\n\n<strong>Vehicle Limits:</strong>\n• Max gross vehicle weight: 3,500 kg\n• Payload: 1,000 – 1,900 kg (varies by body style)\n\n<strong>When Towing:</strong>\n• Monitor engine oil temperature (max 130°C)\n• Tyre pressure (fully loaded): Front 400 kPa / Rear 475 kPa\n• Fuel tank: 75L standard / 90L optional\n\nThe 180 HP variant with 450 Nm torque is recommended for frequent towing operations.",
        docs: [6, 7],
        latency: 268
    },
    "dpf": {
        answer: "DPF diagnostic information for the <strong>Jeep Compass</strong> (1.6 MultiJet diesel):\n\n<strong>How it works:</strong>\nThe combined DPF/SCR catalytic converter regenerates passively during highway driving, or the ECU triggers active regeneration when soot loading exceeds 45%.\n\n<strong>Diagnostic Trouble Codes:</strong>\n• <code>P2002</code> — DPF efficiency below threshold\n• <code>P2463</code> — DPF soot accumulation\n• <code>P246B</code> — DPF pressure too high\n• <code>P2BAD</code> — NOx sensor malfunction\n\n<strong>What to do when the DPF light comes on:</strong>\n1. Drive continuously for 20+ minutes at 60+ km/h\n2. This should trigger forced regeneration\n3. If the light flashes — visit dealer immediately\n\n⚠️ Dealer-level forced regeneration requires the <strong>Witech diagnostic tool</strong>.",
        docs: [8, 9],
        latency: 295
    },
    "torque": {
        answer: "Torque specifications for the <strong>1.5 BlueHDi (DV5R)</strong> engine:\n\n<strong>Engine Performance:</strong>\n• Power: 130 HP @ 3,750 RPM\n• Max torque: <strong>300 Nm @ 1,750 RPM</strong>\n\n<strong>Assembly Torque Values:</strong>\n• Cylinder head bolts: 20 Nm → +60° → +60° → +60° (4-pass angle method)\n• Connecting rod bolts: 25 Nm + 47° (use new bolts)\n• Main bearing caps: 25 Nm + 180°\n• Oil pump mounting: 10 Nm\n• Injector clamps: 7.5 Nm\n• Turbo mounting nuts: 25 Nm\n\n<strong>Timing:</strong> Belt replacement at 150,000 km or 10 years. Requires Stellantis timing pins (tool ref: 0197-Q and 0197-Q1).",
        docs: [10, 11],
        latency: 253
    }
};

// ===== Keyword Matching (simulated vector search) =====
function findRelevantDocs(query) {
    const q = query.toLowerCase();
    const scores = documentCorpus.map((doc, idx) => {
        const text = (doc.content + " " + doc.section + " " + doc.source).toLowerCase();
        const words = q.split(/\s+/).filter(w => w.length > 2);
        let score = 0;
        let matches = [];
        words.forEach(word => {
            const count = (text.match(new RegExp(word, 'gi')) || []).length;
            if (count > 0) {
                score += count * (word.length / 3);
                matches.push(word);
            }
        });
        // Boost for title/section matches
        const sectionLower = doc.section.toLowerCase();
        const sourceLower = doc.source.toLowerCase();
        words.forEach(word => {
            if (sectionLower.includes(word)) score += 3;
            if (sourceLower.includes(word)) score += 2;
        });
        return { idx, score, matches, doc };
    });

    return scores
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
        .map(s => ({
            ...s,
            similarity: Math.min(0.98, 0.65 + (s.score / (scores.reduce((max, c) => Math.max(max, c.score), 1)) * 0.33))
        }));
}

function findBestAnswer(query) {
    const q = query.toLowerCase();
    const keys = Object.keys(qaKnowledge);
    let bestMatch = null;
    let bestScore = 0;

    keys.forEach(key => {
        const keywords = key.split(/\s+/);
        let score = 0;
        keywords.forEach(kw => {
            if (q.includes(kw)) score += 2;
        });
        if (score > bestScore) {
            bestScore = score;
            bestMatch = key;
        }
    });

    if (bestMatch && bestScore >= 2) {
        return qaKnowledge[bestMatch];
    }

    // Fallback
    const relevantDocs = findRelevantDocs(query);
    if (relevantDocs.length > 0) {
        const topDoc = relevantDocs[0].doc;
        return {
            answer: `Based on the retrieved documents, here's what I found in the <strong>${topDoc.source}</strong> (${topDoc.section}):\n\n${topDoc.content}\n\n<em>This answer was generated from the most relevant document chunk. For more specific questions, try referencing the vehicle model and system (e.g., brakes, engine, transmission).</em>`,
            docs: relevantDocs.map(d => d.idx),
            latency: Math.floor(Math.random() * 100) + 250
        };
    }

    return {
        answer: "I couldn't find specific documentation matching your query in the current knowledge base. The corpus covers:\n\n• <strong>Peugeot 3008</strong> — engine, maintenance, transmission\n• <strong>Citroën C5 Aircross</strong> — brakes, suspension\n• <strong>Opel Grandland</strong> — hybrid system, ADAS, safety\n• <strong>Fiat Ducato</strong> — towing, engine options\n• <strong>Jeep Compass</strong> — DPF diagnostics\n• <strong>1.5 BlueHDi</strong> — torque specs, timing\n\nTry rephrasing your question or ask about one of these topics!",
        docs: [],
        latency: 180
    };
}

// ===== DOM Elements =====
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const suggestions = document.getElementById('suggestions');
const pipelineStages = document.getElementById('pipelineStages');
const retrievedDocs = document.getElementById('retrievedDocs');
const docsList = document.getElementById('docsList');
const docCount = document.getElementById('docCount');

let isProcessing = false;

// ===== Send Message =====
function sendMessage(text) {
    if (isProcessing || !text.trim()) return;
    isProcessing = true;
    sendBtn.disabled = true;
    chatInput.value = '';

    // Hide suggestions after first query
    suggestions.style.display = 'none';

    // Add user message
    addMessage(text, 'user');

    // Simulate RAG pipeline
    runPipeline(text);
}

function addMessage(text, type, meta = null) {
    const msg = document.createElement('div');
    msg.className = `message ${type}-message`;

    if (type === 'user') {
        msg.innerHTML = `
            <div class="message-avatar">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div class="message-content">
                <div class="message-name">You</div>
                <div class="message-text">${text}</div>
            </div>
        `;
    } else {
        let metaHtml = '';
        if (meta) {
            metaHtml = `<div class="message-meta">
                <span class="meta-badge">DistilBERT</span>
                <span class="meta-badge">RAG</span>
                <span class="meta-badge">FAISS</span>
                <span class="meta-latency">⚡ ${meta.latency}ms</span>
            </div>`;
        }
        msg.innerHTML = `
            <div class="message-avatar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 0-4 4c0 2 2 3 2 6h4c0-3 2-4 2-6a4 4 0 0 0-4-4z"/><path d="M10 18h4"/><path d="M10 22h4"/></svg>
            </div>
            <div class="message-content">
                <div class="message-name">AutoDoc AI</div>
                <div class="message-text">${text}</div>
                ${metaHtml}
            </div>
        `;
    }

    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
    const div = document.createElement('div');
    div.className = 'message bot-message';
    div.id = 'typingMsg';
    div.innerHTML = `
        <div class="message-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 0-4 4c0 2 2 3 2 6h4c0-3 2-4 2-6a4 4 0 0 0-4-4z"/><path d="M10 18h4"/><path d="M10 22h4"/></svg>
        </div>
        <div class="message-content">
            <div class="message-name">AutoDoc AI</div>
            <div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>
        </div>
    `;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const el = document.getElementById('typingMsg');
    if (el) el.remove();
}

// ===== RAG Pipeline Simulation =====
async function runPipeline(query) {
    const stages = [
        { id: 'embed', title: 'Embedding Query', desc: 'Converting query to 384-dim vector using MiniLM-L6', icon: '⟨⟩', delay: 600 },
        { id: 'search', title: 'Vector Search (FAISS)', desc: 'Searching 15 document chunks for top-k matches', icon: '🔍', delay: 800 },
        { id: 'context', title: 'Context Assembly', desc: 'Building prompt with retrieved context window', icon: '📋', delay: 500 },
        { id: 'generate', title: 'Generating Answer', desc: 'DistilBERT fine-tuned model inference', icon: '🤖', delay: 1200 },
    ];

    // Reset pipeline
    pipelineStages.innerHTML = '';
    retrievedDocs.style.display = 'none';

    // Add typing indicator
    addTypingIndicator();

    // Run each stage
    for (let i = 0; i < stages.length; i++) {
        const stage = stages[i];

        // Add stage as active
        const stageEl = document.createElement('div');
        stageEl.className = 'pipeline-stage active';
        stageEl.id = `stage-${stage.id}`;
        stageEl.innerHTML = `
            <div class="stage-icon active">
                <span style="font-size:16px">${stage.icon}</span>
            </div>
            <div class="stage-info">
                <span class="stage-title">${stage.title}</span>
                <span class="stage-desc">${stage.desc}</span>
            </div>
        `;
        pipelineStages.appendChild(stageEl);

        await sleep(stage.delay);

        // Mark as done
        stageEl.className = 'pipeline-stage done';
        stageEl.querySelector('.stage-icon').className = 'stage-icon done';
        stageEl.querySelector('.stage-icon').innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>';

        // After search stage, show retrieved docs
        if (stage.id === 'search') {
            const results = findRelevantDocs(query);
            showRetrievedDocs(results, query);
            const metricEl = document.createElement('span');
            metricEl.className = 'stage-metric';
            metricEl.textContent = `${results.length} chunks retrieved`;
            stageEl.querySelector('.stage-info').appendChild(metricEl);
        }

        if (stage.id === 'embed') {
            const metricEl = document.createElement('span');
            metricEl.className = 'stage-metric';
            metricEl.textContent = '384-dim vector';
            stageEl.querySelector('.stage-info').appendChild(metricEl);
        }
    }

    // Generate answer
    removeTypingIndicator();
    const answer = findBestAnswer(query);
    addMessage(answer.answer, 'bot', { latency: answer.latency });

    // Add final metric to generate stage
    const genStage = document.getElementById('stage-generate');
    if (genStage) {
        const metricEl = document.createElement('span');
        metricEl.className = 'stage-metric';
        metricEl.textContent = `${answer.latency}ms latency`;
        genStage.querySelector('.stage-info').appendChild(metricEl);
    }

    isProcessing = false;
    sendBtn.disabled = false;
    chatInput.focus();
}

function showRetrievedDocs(results, query) {
    retrievedDocs.style.display = 'block';
    docCount.textContent = `${results.length} chunks`;
    docsList.innerHTML = '';

    results.forEach((result, i) => {
        const doc = result.doc;
        const similarity = (result.similarity * 100).toFixed(1);
        const scoreClass = result.similarity > 0.85 ? 'high' : 'medium';

        // Highlight matching terms in excerpt
        let excerpt = doc.content.substring(0, 180) + '...';
        result.matches.forEach(match => {
            const regex = new RegExp(`(${match})`, 'gi');
            excerpt = excerpt.replace(regex, '<mark>$1</mark>');
        });

        const itemEl = document.createElement('div');
        itemEl.className = 'doc-item';
        itemEl.style.animationDelay = `${i * 0.1}s`;
        itemEl.innerHTML = `
            <div class="doc-item-header">
                <span class="doc-source">${doc.source}</span>
                <span class="doc-score ${scoreClass}">${similarity}%</span>
            </div>
            <div class="doc-excerpt">${excerpt}</div>
        `;
        docsList.appendChild(itemEl);
    });
}

// ===== Utility =====
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== Event Listeners =====
sendBtn.addEventListener('click', () => sendMessage(chatInput.value));

chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(chatInput.value);
    }
});

document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        sendMessage(chip.dataset.q);
    });
});
