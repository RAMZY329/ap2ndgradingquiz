let currentTopic = "metric_conversion"; // default to Metric System conversions (length, weight, volume)

// Problem generators
const ProblemGenerator = {
  // Metric conversions: length, weight, volume
  metric_conversion: () => {
    // Helpers
    function randInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function roundTo(n, decimals) {
      const p = Math.pow(10, decimals || 0);
      return Math.round(n * p) / p;
    }

    // Define unit groups and multipliers following the exact chains provided
    // Metric base units: meter (m), gram (g), liter (L)
    // Also include English/Imperial groups for Length, Weight, and Volume
    const groups = [
      {
        name: "Metric Length",
        // mm -> cm -> dm -> m -> dam -> hm -> km (each step x10)
        units: [
          { name: "mm", toBase: 0.001 },
          { name: "cm", toBase: 0.01 },
          { name: "dm", toBase: 0.1 },
          { name: "m", toBase: 1 },
          { name: "dam", toBase: 10 },
          { name: "hm", toBase: 100 },
          { name: "km", toBase: 1000 },
        ],
      },
      {
        name: "Metric Mass",
        // mg -> cg -> dg -> g -> dag -> hg -> kg (each step x10)
        units: [
          { name: "mg", toBase: 0.001 },
          { name: "cg", toBase: 0.01 },
          { name: "dg", toBase: 0.1 },
          { name: "g", toBase: 1 },
          { name: "dag", toBase: 10 },
          { name: "hg", toBase: 100 },
          { name: "kg", toBase: 1000 },
        ],
      },
      {
        name: "Metric Volume",
        // mL -> cL -> dL -> L -> daL -> hL -> kL (each step x10)
        units: [
          { name: "mL", toBase: 0.001 },
          { name: "cL", toBase: 0.01 },
          { name: "dL", toBase: 0.1 },
          { name: "L", toBase: 1 },
          { name: "daL", toBase: 10 },
          { name: "hL", toBase: 100 },
          { name: "kL", toBase: 1000 },
        ],
      },
      {
        name: "English Length",
        // Use inch as the base unit for this group: in, ft, yd, mi
        // 1 ft = 12 in, 1 yd = 3 ft = 36 in, 1 mi = 5280 ft = 63360 in
        units: [
          { name: "in", toBase: 1 },
          { name: "ft", toBase: 12 },
          { name: "yd", toBase: 36 },
          { name: "mi", toBase: 63360 },
        ],
      },
      {
        name: "English Weight",
        // Use ounce (oz) as base: 1 lb = 16 oz, 1 ton = 2000 lb = 32000 oz
        units: [
          { name: "oz", toBase: 1 },
          { name: "lb", toBase: 16 },
          { name: "ton", toBase: 32000 },
        ],
      },
      {
        name: "English Volume",
        // Use teaspoon (tsp) as base. Standard US customary relationships:
        // 1 tbsp = 3 tsp, 1 fl oz = 2 tbsp = 6 tsp, 1 cup (c) = 8 fl oz = 48 tsp
        // 1 pt = 2 c = 96 tsp, 1 qt = 2 pt = 4 c = 192 tsp, 1 gal = 4 qt = 768 tsp
        units: [
          { name: "tsp", toBase: 1 },
          { name: "tbsp", toBase: 3 },
          { name: "fl oz", toBase: 6 },
          { name: "c", toBase: 48 },
          { name: "pt", toBase: 96 },
          { name: "qt", toBase: 192 },
          { name: "gal", toBase: 768 },
        ],
      },
    ];

    // Pick a random group and two different units from it
    const grp = groups[Math.floor(Math.random() * groups.length)];
    const fromIdx = randInt(0, grp.units.length - 1);
    let toIdx = randInt(0, grp.units.length - 1);
    while (toIdx === fromIdx) {
      toIdx = randInt(0, grp.units.length - 1);
    }

    const from = grp.units[fromIdx];
    const to = grp.units[toIdx];

    // Choose a base numeric value that's sensible depending on units
    // Use different ranges to avoid very tiny/huge answers
    let value;
    if (from.toBase >= 1000) {
      // from is large (e.g., km, t) -> pick small integer
      value = roundTo(Math.random() * 50 + 1, 3); // 1..51
    } else if (from.toBase <= 0.001) {
      // from is very small (e.g., mm, mg, mL) -> pick larger integer
      value = roundTo(Math.random() * 500 + 10, 3); // 10..510
    } else {
      value = roundTo(Math.random() * 200 + 1, 3); // 1..201
    }

    // Compute in base unit then convert to target
    const base = value * from.toBase; // value in base units
    const rawAnswer = base / to.toBase;

    // Format question and sensible rounding for display
    const roundedAnswer = roundTo(rawAnswer, 3);

    // Remove unnecessary .0 or trailing zeros when possible for nicer options
    function fmtNumber(n) {
      if (Number.isInteger(n)) return `${n}`;
      return `${n}`.replace(/(?:\.0+|(?<=\.[0-9]*[1-9])0+)$/, "");
    }

    const question = `Convert ${fmtNumber(value)} ${from.name} to ${to.name} (${grp.name})`;

    return { question, answer: roundedAnswer };
  },
};

// QUESTION BANK for Araling Panlipunan (Migration & Globalization)
const APQuestionBank = [
  { id: 1, q: 'Ang migrasyon ay tumutukoy sa', options: { A: 'paglipat ng tao mula sa isang lugar patungo sa iba', B: 'pagtutulungan ng mga bansa', C: 'paglaganap ng teknolohiya', D: 'pagpapalitan ng kultura' }, ans: 'A' },
  { id: 2, q: 'Ang taong lumilipat ng bansa upang doon permanenteng manirahan ay tinatawag na', options: { A: 'turista', B: 'migrante', C: 'bisita', D: 'dayuhan' }, ans: 'B' },
  { id: 3, q: 'Ang immigration ay tumutukoy sa', options: { A: 'pag-alis ng bansa', B: 'pagpasok sa bansa', C: 'paglalakbay', D: 'pag-aaral sa ibang bansa' }, ans: 'B' },
  { id: 4, q: 'Ang emigration ay nangangahulugang', options: { A: 'pagpasok ng tao sa bansa', B: 'pag-alis ng tao mula sa bansa', C: 'pamamalagi sa sariling bansa', D: 'pagbalik sa sariling bayan' }, ans: 'B' },
  { id: 5, q: 'Ano ang tawag sa mga Pilipinong nagtatrabaho sa ibang bansa?', options: { A: 'OFW', B: 'DOLE', C: 'POEA', D: 'DFA' }, ans: 'A' },
  { id: 6, q: 'Ang pangunahing dahilan ng migrasyon ay', options: { A: 'edukasyon', B: 'trabaho at kabuhayan', C: 'libangan', D: 'turismo' }, ans: 'B' },
  { id: 7, q: 'Ang seasonal migration ay', options: { A: 'pansamantalang migrasyon', B: 'permanenteng migrasyon', C: 'sapilitang migrasyon', D: 'ilegal na migrasyon' }, ans: 'A' },
  { id: 8, q: 'Ang internal migration ay', options: { A: 'paglipat sa loob ng sariling bansa', B: 'paglipat sa ibang kontinente', C: 'paglalakbay sa ibang bansa', D: 'pagpasok ng mga dayuhan' }, ans: 'A' },
  { id: 9, q: 'Ang forced migration ay nangyayari kapag', options: { A: 'pinili ng tao ang lumipat', B: 'may kalamidad o digmaan', C: 'may bakasyon', D: 'may kasayahan' }, ans: 'B' },
  { id: 10, q: 'Ang return migration ay', options: { A: 'hindi pagbabalik sa bansa', B: 'pagbabalik sa sariling bayan', C: 'pagtira sa bagong bansa', D: 'pagpunta sa ibang lungsod' }, ans: 'B' },
  { id: 11, q: 'Ano ang tawag sa migrasyong dulot ng pagnanais ng mas mataas na edukasyon?', options: { A: 'political migration', B: 'social migration', C: 'educational migration', D: 'economic migration' }, ans: 'C' },
  { id: 12, q: 'Ang mga tumatakas sa digmaan ay halimbawa ng', options: { A: 'refugees', B: 'turista', C: 'negosyante', D: 'trabahador' }, ans: 'A' },
  { id: 13, q: 'Ang brain drain ay', options: { A: 'pagtaas ng kalidad ng edukasyon', B: 'pagkawala ng mga propesyonal sa bansa', C: 'pagdami ng manggagawa', D: 'pagbabalik ng mga OFW' }, ans: 'B' },
  { id: 14, q: 'Ang push factor ay tumutukoy sa', options: { A: 'dahilan upang manatili sa bansa', B: 'dahilan ng pag-alis', C: 'dahilan ng pagbalik', D: 'dahilan ng pag-angat' }, ans: 'B' },
  { id: 15, q: 'Ang pull factor ay tumutukoy sa', options: { A: 'dahilan ng pagtigil sa pag-aaral', B: 'dahilan ng pagnanais lumipat sa ibang bansa', C: 'dahilan ng pag-alis ng iba', D: 'dahilan ng pagkasira ng kultura' }, ans: 'B' },
  { id: 16, q: 'Ang pagtaas ng demand sa mga manggagawang Pilipino sa ibang bansa ay isang', options: { A: 'push factor', B: 'pull factor', C: 'negative effect', D: 'political effect' }, ans: 'B' },
  { id: 17, q: 'Alin sa mga sumusunod ang halimbawa ng push factor?', options: { A: 'oportunidad sa trabaho', B: 'mataas na suweldo sa abroad', C: 'kahirapan at kawalan ng trabaho', D: 'pagkakaroon ng scholarship' }, ans: 'C' },
  { id: 18, q: 'Ang mga bansang tumatanggap ng migrante ay tinatawag na', options: { A: 'host country', B: 'source country', C: 'migrant country', D: 'tourist country' }, ans: 'A' },
  { id: 19, q: 'Ang mga bansang pinagmumulan ng migrante ay tinatawag na', options: { A: 'guest country', B: 'host country', C: 'source country', D: 'home country' }, ans: 'C' },
  { id: 20, q: 'Ang remittance ay', options: { A: 'pera na ipinapadala ng mga OFW sa pamilya', B: 'buwis ng gobyerno', C: 'tulong pinansyal ng LGU', D: 'perang donasyon' }, ans: 'A' },
  { id: 21, q: 'Ang globalisasyon ay', options: { A: 'pagkakabukod-bukod ng mga bansa', B: 'pag-uugnay ng mga bansa sa ekonomiya, kultura, at politika', C: 'pag-aaway ng mga bansa', D: 'pagtaas ng lokal na kita' }, ans: 'B' },
  { id: 22, q: 'Isa sa mga dahilan ng globalisasyon ay', options: { A: 'pagputol ng komunikasyon', B: 'mabilis na teknolohiya', C: 'pagbagal ng transportasyon', D: 'kakulangan ng trabaho' }, ans: 'B' },
  { id: 23, q: 'Ang World Trade Organization (WTO) ay nagtataguyod ng', options: { A: 'kalakalang pandaigdig', B: 'turismo', C: 'edukasyon', D: 'relihiyon' }, ans: 'A' },
  { id: 24, q: 'Ang global village ay nangangahulugang', options: { A: 'mundo ay nagiging parang iisang baryo', B: 'nagkakahiwalay ang mga bansa', C: 'pagkawala ng komunikasyon', D: 'pagbagal ng kalakalan' }, ans: 'A' },
  { id: 25, q: 'Isa sa mga positibong epekto ng globalisasyon ay', options: { A: 'pagtaas ng presyo ng bilihin', B: 'pagdami ng impormasyon at oportunidad', C: 'pagtaas ng polusyon', D: 'pagkawala ng kultura' }, ans: 'B' },
  { id: 26, q: 'Isa sa mga negatibong epekto ng globalisasyon ay', options: { A: 'mas malawak na kaalaman', B: 'pagdami ng trabaho', C: 'pagkawala ng lokal na identidad', D: 'mas murang produkto' }, ans: 'C' },
  { id: 27, q: 'Alin sa mga sumusunod ang epekto ng globalisasyon sa edukasyon?', options: { A: 'pagbaba ng kalidad', B: 'pagtaas ng global standards', C: 'pagkakait ng impormasyon', D: 'pagtaas ng matrikula' }, ans: 'B' },
  { id: 28, q: 'Ang multinational companies ay', options: { A: 'negosyo sa loob lamang ng bansa', B: 'kompanyang may operasyon sa iba\'t ibang bansa', C: 'lokal na negosyo', D: 'pagmamay-ari ng gobyerno' }, ans: 'B' },
  { id: 29, q: 'Alin ang halimbawa ng cultural globalization?', options: { A: 'pagkain ng fast food na galing ibang bansa', B: 'pagtaas ng buwis', C: 'pagkakaroon ng agrikultura', D: 'paggawa ng batas' }, ans: 'A' },
  { id: 30, q: 'Ang economic globalization ay', options: { A: 'ugnayan sa palitan ng produkto, serbisyo, at kapital', B: 'pakikialam sa relihiyon', C: 'pagputol ng ugnayan', D: 'paglayo ng mga bansa' }, ans: 'A' },
  { id: 31, q: 'Isa sa positibong epekto ng migrasyon ay', options: { A: 'pagtaas ng remittance', B: 'pagbaba ng ekonomiya', C: 'pagkawala ng manggagawa', D: 'brain drain' }, ans: 'A' },
  { id: 32, q: 'Isa sa negatibong epekto ng migrasyon ay', options: { A: 'pagtaas ng kabuhayan', B: 'pagkakahiwalay ng pamilya', C: 'pagbalik ng mga migrante', D: 'pag-unlad ng bansa' }, ans: 'B' },
  { id: 33, q: 'Ang mga migrante ay nakakatulong sa host country sa pamamagitan ng', options: { A: 'pagdadagdag ng lakas paggawa', B: 'pagtaas ng buwis', C: 'pagtaas ng krimen', D: 'pag-alis ng trabaho' }, ans: 'A' },
  { id: 34, q: 'Ang brain gain ay', options: { A: 'pagkawala ng propesyonal', B: 'pagbabalik ng mga eksperto sa sariling bansa', C: 'pagtaas ng kahirapan', D: 'pagbaba ng edukasyon' }, ans: 'B' },
  { id: 35, q: 'Ang globalisasyon ay nagdudulot ng mas malawak na', options: { A: 'kompetisyon', B: 'pagkakahiwalay', C: 'kalituhan', D: 'kakulangan sa kaalaman' }, ans: 'A' },
  { id: 36, q: 'Alin sa mga sumusunod ang positibong epekto ng globalisasyon sa ekonomiya?', options: { A: 'pagbaba ng dayuhang pamumuhunan', B: 'pagtaas ng oportunidad sa trabaho', C: 'pagtaas ng buwis', D: 'pagkawala ng industriya' }, ans: 'B' },
  { id: 37, q: 'Ang kakulangan ng proteksyon sa OFW ay isang', options: { A: 'positibong epekto', B: 'negatibong epekto', C: 'personal na isyu', D: 'pambansang tagumpay' }, ans: 'B' },
  { id: 38, q: 'Ang paglaganap ng dayuhang kultura ay isang', options: { A: 'positibong epekto', B: 'neutral na epekto', C: 'negatibong epekto', D: 'walang epekto' }, ans: 'C' },
  { id: 39, q: 'Ang pagtaas ng remittance ay may epekto sa', options: { A: 'ekonomiya ng bansa', B: 'relihiyon', C: 'politika', D: 'kalikasan' }, ans: 'A' },
  { id: 40, q: 'Sa kabuuan, ang globalisasyon at migrasyon ay may', options: { A: 'puro negatibong epekto', B: 'puro positibong epekto', C: 'parehong positibo at negatibong epekto', D: 'walang epekto' }, ans: 'C' }
];

// Add an AP MCQ problem generator so getProblem() can return AP items when currentTopic is set
ProblemGenerator.ap_long_quiz = () => {
  const idx = Math.floor(Math.random() * APQuestionBank.length);
  const item = APQuestionBank[idx];
  // Return a problem object with options and ans (letter)
  return {
    id: item.id,
    question: item.q,
    options: item.options,
    answer: item.ans
  };
};

function loadTopic() {
  const section = document.getElementById('topic-section');
  currentTopic = 'metric_conversion';

  // Study guide content about Globalisasyon at Migrasyon
  section.innerHTML = `
    <h2>Globalisasyon at Migrasyon - Study Guide</h2>
    <div style="background:#f0f4c3;padding:1rem;border-radius:8px;border-left:5px solid #cddc39;margin-bottom:1rem;">
      <h3>Konsepto</h3>
      <p>Ang globalisasyon ay ang proseso ng pag-uugnay ng mga bansa sa larangan ng ekonomiya, kultura, at politika. Nagdudulot ito ng mas mabilis na palitan ng impormasyon, produkto, serbisyo, at ideya.</p>
      <p>Ang migrasyon ay ang paglipat ng mga tao mula sa isang lugar patungo sa iba, maaaring internal (loob ng bansa) o international (sa ibang bansa). May iba't ibang uri at dahilan gaya ng economic, social, political, at environmental factors.</p>
    </div>

    <h3>Uri at Dahilan ng Migrasyon</h3>
    <ul>
      <li><strong>Internal migration</strong> - paglipat sa loob ng bansa (hal. urbanisasyon)</li>
      <li><strong>International migration</strong> - paglipat sa ibang bansa (hal. labor migration, refugee flows)</li>
      <li><strong>Push factors</strong> - dahilan ng pag-alis (kahirapan, digmaan, kalamidad)</li>
      <li><strong>Pull factors</strong> - dahilan ng pag-akit (oportunidad sa trabaho, mataas na sahod, edukasyon)</li>
    </ul>

    <h3>Mga Epekto</h3>
    <p>Positibo: remittances, skills transfer, cultural exchange, economic opportunities.</p>
    <p>Negatibo: brain drain, pagkakahiwalay ng pamilya, pagkasira ng lokal na identidad, exploitation ng migrant workers.</p>

    <h3>Globalisasyon</h3>
    <p>Mga driver: teknolohiya (internet, komunikasyon), mabilis na transportasyon, international trade agreements (hal. WTO), multinational corporations.</p>
    <p>Mga epekto: mas malawak na access sa impormasyon at merkado, ngunit nagdudulot din ng kompetisyon at posibleng pagkawala ng lokal na kultura.</p>

    <div style="margin-top:1rem;">
      <button id="btn-open-quiz">Open AP Practice Quiz</button>
    </div>
  `;

  // Provide quick link to open Practice mode with AP questions
  document.getElementById('btn-open-quiz').addEventListener('click', () => {
    // switch topic so practice uses APQuestionBank
    currentTopic = 'ap_long_quiz';
    // show Practice section
    if (typeof initPractice === 'function') initPractice();
    // navigate to Practice via main.js if available
    try { document.getElementById('btn-practice').click(); } catch (e) {}
  });
}

// Always returns a valid problem
// Always returns a valid problem object: { question: string, answer: number }
function getProblem() {
  if (!currentTopic) {
    currentTopic = "metric_conversion"; // fallback
  }
  return ProblemGenerator[currentTopic]();
}
