import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../docs/index.html', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const data = JSON.parse(html.match(/<script id="comparison-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const calibrationEvidence = JSON.parse(html.match(/<script id="calibration-evidence" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const code = html.match(/<script id="report-code">([\s\S]*?)<\/script>/)[1];
new Script(code);
// Independent Python refresh calculations, kept here so checks do not require source receipts or network access.
const expected = {
  "count": 64,
  "noBugIds": ["muse-wonder-standard-high", "muse-wonder-contributor-high", "muse-ember-standard-max", "muse-ember-standard-xhigh"],
  "firstTenTasks": [520, 480, 340, 208, 194, 44, 34, 1674, 1094, 86],
  "bases": {
    "intelligence": {
      "defaultFloor": 48,
      "defaultTaskCount": 28,
      "allTaskFrontier": ["luna-low", "luna-medium", "haiku-low", "luna-high", "terra-low", "muse-ember-1-1-standard-max", "astra-6-3-low", "antigravity-neon-low", "sol-6-2-medium", "astra-6-3-medium", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max", "fable-max"],
      "defaultTaskFrontier": ["sol-6-2-medium", "astra-6-3-medium", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max", "fable-max"]
    },
    "engineering": {
      "defaultFloor": 53,
      "defaultTaskCount": 28,
      "allTaskFrontier": ["luna-low", "luna-medium", "haiku-low", "luna-high", "terra-low", "muse-ember-1-1-standard-max", "astra-6-3-low", "antigravity-neon-low", "sol-6-2-medium", "astra-6-3-medium", "sol-6-2-xhigh", "antigravity-neon-medium", "astra-6-3-high", "astra-6-3-xhigh", "antigravity-neon-xhigh", "astra-6-3-max", "fable-high", "fable-xhigh", "fable-max"],
      "defaultTaskFrontier": ["sol-6-2-medium", "astra-6-3-medium", "sol-6-2-xhigh", "antigravity-neon-medium", "astra-6-3-high", "astra-6-3-xhigh", "antigravity-neon-xhigh", "astra-6-3-max", "fable-high", "fable-xhigh", "fable-max"]
    }
  },
  "bugs": {
    "bugCount": 60,
    "evidenceSets": 167,
    "neverFixed": 19,
    "fieldRates": {"1": 0.0, "2": 0.001996007984031936, "3": 0.003992015968063872, "4": 0.0011976047904191617, "5": 0.0, "6": 0.009980039920159679, "7": 0.0, "8": 0.0, "9": 0.0, "10": 0.0, "11": 0.0, "12": 0.0, "13": 0.5806387225548902, "14": 0.0, "15": 0.00439121756487026, "16": 0.7624750499001995, "17": 0.18246364414029084, "18": 0.0, "19": 0.0, "20": 0.912375249500998, "21": 0.3252922725976618, "22": 0.6431137724550898, "23": 0.26843455945252354, "24": 0.06506986027944112, "25": 0.6602794411177645, "26": 0.32814371257485025, "27": 0.4936127744510978, "28": 0.32629027658967774, "29": 0.6005988023952096, "30": 0.9181636726546907, "31": 0.006387225548902195, "32": 0.1386370116909039, "33": 0.5735386370116909, "34": 0.5707442258340462, "35": 0.1634730538922156, "36": 0.1253493013972056, "37": 0.2749073282007414, "38": 0.10336469917308241, "39": 0.6600798403193613, "40": 0.38431708012546334, "41": 0.31114913031080693, "42": 0.08414599372683206, "43": 0.8005988023952095, "44": 0.4345309381237525, "45": 0.6533219275734246, "46": 0.17884231536926148, "47": 0.6849158825206729, "48": 0.0, "49": 0.696549757627602, "50": 0.7239520958083833, "51": 0.15731394354148845, "52": 0.024807527801539775, "53": 0.05933846592529227, "54": 0.0, "55": 0.11616766467065867, "56": 0.08089535215283718, "57": 0.013572854291417165, "58": 0.0, "59": 0.16909039064727688, "60": 0.5181351582549187, "61": 0.20199600798403194, "62": 0.6005988023952096, "63": 0.0, "64": 0.15489021956087826, "65": 0.004191616766467066, "66": 0.13855146849158825, "67": 0.016167664670658683, "68": 0.1029940119760479, "69": 0.1648987738808098, "70": 0.43992015968063874, "71": 0.6574850299401197, "72": 0.0, "73": 0.05725691474194468, "74": 0.16104932991160537, "75": 0.001996007984031936, "76": 0.9107784431137724, "77": 0.6696606786427145, "78": 0.21120615911035073, "79": 0.22338180781294553, "80": 0.3234673510122612, "81": 0.036555460507556314, "82": 0.4727972626176219, "83": 0.8920159680638723, "84": 0.7920159680638723, "85": 0.02155688622754491, "86": 0.0029940119760479044, "87": 0.048303393213572854, "88": 0.11137724550898205, "89": 0.01437125748502994, "90": 0.025149700598802397, "91": 0.2890219560878243, "92": 0.672797262617622, "93": 0.15868263473053892, "94": 0.14693470202452238, "95": 0.2631879098944967, "96": 0.22931280296549758, "97": 0.6403193612774452, "98": 0.7321357285429142, "99": 0.9401197604790419, "100": 0.7088679783290561, "101": 0.0, "102": 0.5935842600513259, "103": 0.0, "104": 0.0, "105": 0.11497005988023952},
    "scores": {"sonnet-high": 12.919532363843741, "opus-medium": 10.43735386370117, "opus-high": 11.036450907708392, "sonnet-xhigh": 14.081665240946677, "opus-xhigh": 13.56305484269556, "grok-high": 5.751040775591674, "grok-xhigh": 10.807162817222698, "sonnet-low": 5.436137249310902, "sonnet-medium": 7.646621043627031, "sonnet-max": 26.438522954091816, "opus-low": 6.657285429141717, "opus-max": 17.93896017488832, "luna-low": 0.8314418781484648, "luna-medium": 0.598003992015968, "luna-high": 1.807670373538637, "luna-xhigh": 5.741391502708868, "luna-max": 6.059195893926433, "haiku-low": 2.598232107214143, "haiku-medium": 2.814599372683205, "haiku-high": 4.110037068719704, "haiku-xhigh": 5.522117669423059, "haiku-max": 6.666509837467921, "grok-low": 5.240024712479802, "fable-low": 17.615169660678642, "fable-medium": 17.80115483319076, "fable-high": 19.135899629312803, "fable-xhigh": 24.146697082026424, "fable-max": 31.263739188290085, "muse-standard-max": 12.208035357855717, "muse-contributor-max": 12.208035357855717, "muse-wonder-standard-max": 12.112850489497196, "muse-wonder-contributor-max": 12.112850489497196, "terra-low": 1.5200836422393307, "terra-medium": 2.452704115578367, "terra-high": 2.8282387605740897, "terra-xhigh": 3.301520767987834, "terra-max": 19.08788138009695, "antigravity-carbon-high": 30.970867788233058, "antigravity-carbon-low": 21.98927858568577, "antigravity-carbon-medium": 29.47423248740614, "antigravity-neon-low": 10.868054367455565, "antigravity-neon-medium": 19.99899249120806, "antigravity-neon-high": 30.791263187909895, "antigravity-neon-xhigh": 33.1618876532649, "antigravity-hydrogen-low": 2.9497291132021672, "antigravity-hydrogen-medium": 8.356468016348256, "antigravity-hydrogen-high": 10.326879574184963, "antigravity-hydrogen-xhigh": 13.47725501378196, "sol-6-2-low": 16.883794316129645, "sol-6-2-medium": 24.11540728067674, "sol-6-2-high": 25.7196749358426, "sol-6-2-xhigh": 25.35666761714666, "sol-6-2-max": 29.089763330481894, "astra-6-3-low": 26.853321927573425, "astra-6-3-medium": 27.906482273548143, "astra-6-3-high": 34.07232202262142, "astra-6-3-xhigh": 36.617308240661536, "astra-6-3-max": 37.980515160155875, "kiro-ergo": 18.373909324208725, "muse-ember-1-1-standard-max": 13.672865697177075},
    "negativeAtOne": 22,
    "allBugFrontier": ["luna-high", "antigravity-hydrogen-low", "luna-max", "muse-ember-1-1-standard-max", "sol-6-2-low", "sol-6-2-medium", "astra-6-3-low", "astra-6-3-medium", "sol-6-2-max", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max"],
    "allBugFrontierWithExtras": ["muse-ember-1-1-standard-max", "sol-6-2-low", "sol-6-2-medium", "sol-6-2-xhigh", "astra-6-3-low", "astra-6-3-medium", "sol-6-2-max", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max"]
  }
};
// Published v5.0.2 inputs and converted task costs through 13 December 2026.
const inputs = [
  ["sonnet-high",41,46,1.64,520,41.4835446931087,46.1776191558442,1.6361294399784785,1],
  ["opus-medium",48,54,2.45,480,48.2586075465741,53.7869299242424,2.4510894376611723,1],
  ["opus-high",52,58,3.46,340,51.7854907722244,57.8076463744589,3.4646622820973185,1],
  ["sonnet-xhigh",50,54,4.09,208,49.8735277282191,53.7911547077922,4.091984916321919,1],
  ["opus-xhigh",58,63,6.05,194,57.5154105625052,62.9568564935065,6.047194490848774,1],
  ["grok-high",35,42,9.39,44,35.1761675080915,41.6482498917749,9.39099011015918,1],
  ["grok-xhigh",35,42,12.43,34,35.3663261006589,41.670770021645,12.425368954933209,1],
  ["sonnet-low",26,33,0.51,1674,25.599199499284,33.3325773809524,0.5113424463897498,1],
  ["sonnet-medium",31,37,0.78,1094,30.8700572653482,37.3295354978355,0.7806560352024481,1],
  ["sonnet-max",55,59,10.02,86,54.7282014953324,58.6309738636364,10.020621343395753,1],
  ["opus-low",35,43,0.98,1202,34.752785007759,43.2168683982684,0.9755293224458845,1],
  ["opus-max",59,65,10.04,118,59.1249717392035,65.2728736471861,10.036409719512749,1],
  ["luna-low",10,19,0.0056,71822,9.66610812336462,18.7273721861472,0.005570110588520392,1],
  ["luna-medium",18,25,0.05,8044,18.4542156192416,24.9270749458874,0.04587822293141405,1],
  ["luna-high",21,27,0.08,5028,21.4795221369633,27.2949658008658,0.08449759856565832,1],
  ["luna-xhigh",23,29,0.14,2872,23.4508728089378,28.9893617965368,0.13504468508470946,1],
  ["luna-max",28,33,0.2,2012,27.8552004938153,33.298545508658,0.20377026395429326,1],
  ["haiku-low",19,27,0.12,7784,18.6180055310996,26.8470458874459,0.1247249552687473,1],
  ["haiku-medium",25,32,0.34,2748,24.6013254343023,31.8447239718615,0.344345075933835,1],
  ["haiku-high",30,37,0.66,1416,29.9753255687531,36.5786742424242,0.6613188775219064,1],
  ["haiku-xhigh",35,41,1.09,856,34.5882708981578,40.5221704004329,1.0923684967508454,1],
  ["haiku-max",37,43,1.87,500,36.5350486385192,42.5762912878788,1.8651879055577645,1],
  ["grok-low",31,38,3.72,112,31.132077602567,37.6871954004329,3.718763707889427,1],
  ["fable-low",54,62,3.1,158,53.8923138799182,61.5353175324675,3.097241904274546,1],
  ["fable-medium",56,65,3.8,130,56.3220356596468,64.6877088203463,3.8026050641787634,1],
  ["fable-high",62,70,9.08,54,61.8723835945334,69.6829439393939,9.078414777860381,1],
  ["fable-xhigh",62,70,14.83,34,62.2167392403357,70.2200483225108,14.828587632511116,1],
  ["fable-max",65,73,26.54,18,64.7656159586463,72.7903746212121,26.53855780398091,1],
  ["muse-standard-max",37,44,2.39,92.0,36.6172039139368,44.0583411255411,2.3857813858107244,1],
  ["muse-contributor-max",37,44,2.39,1146.0,36.6172039139368,44.0583411255411,2.3857813858107244,1],
  ["muse-wonder-standard-max",44,50,6.95,30.0,43.7263377513583,49.6671028138528,6.9520364786062245,1],
  ["muse-wonder-standard-high",41,47,4.56,44.0,40.5266079185604,46.5172061147186,4.560546278670271,1],
  ["muse-wonder-contributor-max",44,50,6.95,360.0,43.7263377513583,49.6671028138528,6.9520364786062245,1],
  ["muse-wonder-contributor-high",41,47,4.56,548.0,40.5266079185604,46.5172061147186,4.560546278670271,1],
  ["muse-ember-standard-max",36,42,0.18,1234,36.0920058571983,41.823659469697,0.17652288594183632,1],
  ["muse-ember-standard-xhigh",34,41,0.15,1480,34.1654659114838,40.9748411255411,0.14590120560236808,1],
  ["terra-low",29,35,0.07,4714,29.4169280792131,35.2157104437229,0.07133756205169729,1],
  ["terra-medium",38,43,0.17,1942,38.1147026172924,42.5741491883117,0.16880458238389412,1],
  ["terra-high",43,47,0.26,1270,42.5354609722664,46.5004481060606,0.2592796466169722,1],
  ["terra-xhigh",45,49,0.4,826,45.250051789066,49.4166886904762,0.40068900166662513,1],
  ["terra-max",51,55,0.96,344,51.3907865344692,54.7933615800866,0.961108031081634,1],
  ["antigravity-carbon-high",60,65,7.76,22,60.1267489305361,65.3861571428572,7.755545745286556,1],
  ["antigravity-carbon-low",54,60,7.19,24,54.1701063997873,60.1772913419913,7.186577262951972,1],
  ["antigravity-carbon-medium",58,64,6.59,26,58.3597925032889,63.9654316017316,6.585776867225546,1],
  ["antigravity-neon-low",44,52,0.88,594.0,44.0831506204565,51.9587830627706,0.8818959310856311,1],
  ["antigravity-neon-medium",55,61,1.9,274.0,54.91279955124,60.9525416125541,1.9045555241044152,1],
  ["antigravity-neon-high",60,65,3.74,140.0,59.8209643895434,65.0601012987013,3.7427499092845027,1],
  ["antigravity-neon-xhigh",62,67,6.44,82.0,61.5497642907825,66.9525284090909,6.444838101104699,1],
  ["antigravity-hydrogen-low",27,36,0.37,1410.0,26.8936694361562,36.2923103896104,0.36737118527242985,1],
  ["antigravity-hydrogen-medium",41,49,0.8,652.0,41.1319465982478,48.9925170995671,0.7979866055252406,1],
  ["antigravity-hydrogen-high",51,57,1.87,280.0,50.9891028971506,57.102216991342,1.8733140062520008,1],
  ["antigravity-hydrogen-xhigh",54,60,3.16,166.0,54.0707438832693,60.2164332251082,3.1601590757006157,1],
  ["sol-6-2-low",41,44,0.18,2488.0,40.552508943285,44.4074372294372,0.18358471526572703,1],
  ["sol-6-2-medium",52,56,0.41,1092.0,52.4252053351351,56.0195319264069,0.40605590960076604,1],
  ["sol-6-2-high",55,59,0.56,800.0,54.8393607736891,58.6676577922078,0.563644652221075,1],
  ["sol-6-2-xhigh",56,60,0.65,690.0,55.6340966236337,59.8421556818182,0.6479676730055945,1],
  ["sol-6-2-max",57,61,1.01,444.0,57.2576209885477,61.164913474026,1.014379970300768,1],
  ["astra-6-3-low",43,49,0.39,2466,43.2449427404596,48.8431220238095,0.3853994194389304,1],
  ["astra-6-3-medium",57,60,1.01,952,57.2415063948594,59.6693795454545,1.0135746106825076,1],
  ["astra-6-3-high",61,65,1.95,494,61.0519718589323,64.8616052489178,1.9509681150025477,1],
  ["astra-6-3-xhigh",62,66,2.74,352,62.1655488842943,65.8301183441558,2.737131988448035,1],
  ["astra-6-3-max",64,68,6.13,156,64.0301395661311,68.2962351190476,6.130935592778814,1],
  ["kiro-ergo",38,43,1.67,8.0,38.0205690673569,42.782133982684,1.674554817086041,1],
  ["muse-ember-1-1-standard-max",41,46,0.08,2776,40.76129367865,45.5352876082251,0.07727297309507805,1]
];
const plain = value => JSON.parse(JSON.stringify(value));
const near = (actual,wanted) => assert.ok(Math.abs(actual - wanted) < 1e-9,`${actual} != ${wanted}`);
const declaration = name => {const match = code.match(new RegExp('^    const ' + name + ' = .+$','m'));assert.ok(match, name + ' declaration');return match[0];};
const names = ['intelligenceScore','reliableBugs','hasBugCoverage','fixRate','bugIds','bugCalibration','calibration','bugCredit','bugPenalty','bugScore','countExtras','fixLabel','totalFixes','resetCostFactor','subscriptionTiers','costRanges','drainCostRanges','drainAxis','activeCostRanges','multiplierForTier','providerNames','tierNamed','tierPinned','eligibleTiers','planWorth','selectedTier','matchesCostRange','tierMultiplier','tierLabel','effectiveMultiplier','planShare','taskSeconds','drainOnTier','drainPlanWorth','drainPlan','costPerBug','metricValue','rating','bugFloors','defaultBugFloor','bugFloorSteps','defaultIntelligenceFloor','intelligenceFloors','dominates','pareto'];
const valueCode = names.map(declaration).join('\n');
const create = (models = data,basis = 'intelligence',strength = 0,extras = false) => {
  const context = {models,calibrationEvidence:models === data ? calibrationEvidence : [],budget:'best',tierQueries:[],planFilter:null,legendNames:{'X Subscription':'X Subscription / Grok Build'},penaltyStrength:strength,controls:{metric:{value:'tasks'},'intelligence-basis':{value:basis},'early-resets':{checked:false},'include-extras':{checked:extras}}};
  return {context,...runInNewContext(valueCode + '\n({' + names.join(',') + '})',context)};
};
assert.equal(Number(html.match(/id="penalty"[^>]*value="([^"]+)"/)[1]),0);
assert.equal(data.length,expected.count);
assert.equal(new Set(data.map(model => model.id)).size,expected.count);
assert.deepEqual(data.map(m => ['id','intelligence','engineering','benchmarkCost','tasks20','aaIntelligenceExact','aaEngineeringExact','aaTaskCostExact','taskPriceFactor'].map(key => m[key])),inputs);
assert.deepEqual(data.slice(0,10).map(m => m.tasks20),expected.firstTenTasks);
assert.deepEqual(data.filter(m => !m.bugHunt).map(m => m.id),expected.noBugIds);
assert.ok(!data.some(m => ['GPT-6.1 Sol','GPT-6 Astra','GPT-6.2 Astra'].includes(m.model)));
assert.ok(!data.some(m => /sol-5-6|kimi-k3-(low|max)|muse-(standard|contributor)-(low|medium|high|xhigh)|grok-medium/.test(m.id)));
const matchesSearch = runInNewContext(declaration('matchesSearch') + '\nmatchesSearch');
for(const model of data){
  assert.equal(model.aaIndexVersion,'5.0.2');
  assert.equal(model.intelligence,Math.round(model.aaIntelligenceExact));
  assert.equal(model.engineering,Math.round(model.aaEngineeringExact));
  {const s = model.aaEngineeringSubScores, vals = [s.knowledge,s.science,s.reasoning,s.coding,s.knowledgeWork], w = [.3,.2,.2,.15,.15];assert.ok(vals.every(v => v > 0 && v <= 100));near(vals.reduce((sum,v,i) => sum + v * w[i],0),model.aaEngineeringExact);assert.equal(model.engineeringVolume,Math.round(Math.exp(vals.reduce((sum,v,i) => sum + w[i] * Math.log(v),0)) * 10) / 10);}
  const [checkDate,checkDay] = /^(luna|haiku|grok|muse-ember)-/.test(model.id) ? ['2026-12-13','13 December'] : model.model === 'Amazon Ergo' ? ['2026-12-05','5 December'] : model.model === 'GPT-6.3 Astra' ? ['2026-12-12','12 December'] : ['2026-11-29','29 November'];
  assert.ok(model.benchmarkCost > 0 && model.multiplier > 0 && model.aaSource && model.sourceDate === checkDate);
  assert.ok(model.sourceNote.includes('AA v5.0.2 and Engineering Index checked ' + checkDay + ' 2026') && !model.sourceNote.includes('v5.0.1'));
  assert.equal(model.tasks20,20 * Math.round(model.multiplier / model.benchmarkCost * 10) / 10);
  assert.ok(matchesSearch(model,model.provider.toLowerCase()));
  assert.equal(matchesSearch(model,'china'),model.country === 'China');
  for(const alias of ['us','usa','united states']) assert.equal(matchesSearch(model,alias),model.country === 'United States');
  if(!model.bugHunt) continue;
  const bug = model.bugHunt;
  assert.ok(bug.fixed > 0 && bug.fixed <= 105 && bug.extras >= 0 && bug.cost_usd > 0);
  assert.equal(bug.coverage_runs,bug.n_runs);
  assert.ok(bug.n_runs >= 1 && ['list','floor','bill'].includes(bug.cost_kind));
  for(const [id,hits] of Object.entries(bug.bug_hits)) assert.ok(Number.isInteger(+id) && +id >= 1 && +id <= 105 && Number.isInteger(hits) && hits >= 0 && hits <= bug.n_runs);
}
const byId = id => data.find(m => m.id === id);
// Best uses Ultra for X and the interpolated Ultra 20x (2× Ultra 5x per dollar) for Antigravity.
const expectedMultiplier = model => model.provider === 'X Subscription' ? 41.4 : model.provider === 'Antigravity' ? 2 * model.multiplier : model.multiplier;
const expectedTasks = model => 20 * Math.round(expectedMultiplier(model) / model.benchmarkCost * 10) / 10;
const carbon = byId('antigravity-carbon-high');
assert.deepEqual([carbon.provider,carbon.reasoning,carbon.multiplier,carbon.taskPriceFactor],['Antigravity','High',8.7,1]);
assert.equal(carbon.multiplier,Math.round(200 * (30.4375 / 7) / 99.99 * 10) / 10);
assert.ok(!data.some(model => model.model === 'Gemini 4 Argon' || (model.model.startsWith('Gemini') && model.provider !== 'Antigravity')));
// Gemini rows: AA v5.0.2 values checked 29 November; Bug Hunt means of three (five for Neon High and XHigh). Carbon's runs were priced at launch rates, so price_factor 2 restates them at standard prices.
for(const [id,effort,general,engineering,cost,tasks,runId,fixed,extras,runCost,date,reliable,runs = 3] of [
  ['carbon-low','Low',54,60,7.19,24,'Gemini 4 Carbon (low effort, Antigravity CLI) - mean of 3',46,18,7.67,'2026-11-13',35],
  ['carbon-medium','Medium',58,64,6.59,26,'Gemini 4 Carbon (medium effort, Antigravity CLI) - mean of 3',56,46.7,24.95,'2026-11-10',48],
  ['carbon-high','High',60,65,7.76,22,'Gemini 4 Carbon (high effort, Antigravity CLI) - mean of 3',57.3,25,31.32,'2026-11-10',47],
  ['neon-low','Low',44,52,.88,594,'Gemini 4 Neon (low effort, Antigravity CLI 1.5.20) - mean of 3',29.7,4.7,5.03,'2026-12-01',24],
  ['neon-medium','Medium',55,61,1.9,274,'Gemini 4 Neon (medium effort, Antigravity CLI 1.5.20) - mean of 3',44,24.3,11.26,'2026-12-01',36],
  ['neon-high','High',60,65,3.74,140,'Gemini 4 Neon (high effort, Antigravity CLI 1.5.20) - mean of 5',57.6,43.2,31.71,'2026-12-02',48,5],
  ['neon-xhigh','XHigh',62,67,6.44,82,'Gemini 4 Neon (xhigh effort, Antigravity CLI 1.5.20) - mean of 5',60.4,48.6,34.13,'2026-12-02',51,5],
  ['hydrogen-low','Low',27,36,.37,1410,'Gemini 4 Hydrogen (low effort, Antigravity CLI) - mean of 3',10.3,6,.43,'2026-11-13',5],
  ['hydrogen-medium','Medium',41,49,.8,652,'Gemini 4 Hydrogen (medium effort, Antigravity CLI) - mean of 3',24.7,17.7,2.1,'2026-11-13',16],
  ['hydrogen-high','High',51,57,1.87,280,'Gemini 4 Hydrogen (high effort, Antigravity CLI) - mean of 3',28.3,12.7,4.42,'2026-11-13',19],
  ['hydrogen-xhigh','XHigh',54,60,3.16,166,'Gemini 4 Hydrogen (xhigh effort, Antigravity CLI) - mean of 3',32.7,34.3,7.07,'2026-11-13',24]
]){
  const model = byId('antigravity-' + id), bug = model.bugHunt, priceFactor = model.model === 'Gemini 4 Carbon' ? 2 : undefined;
  assert.deepEqual([model.reasoning,model.intelligence,model.engineering,model.benchmarkCost,model.tasks20],[effort,general,engineering,cost,tasks]);
  near(model.benchmarkCost,Math.round(model.aaTaskCostExact * model.taskPriceFactor * 100) / 100);
  assert.deepEqual([bug.id,bug.fixed,bug.extras,bug.cost_usd,bug.cost_kind,bug.n_runs,bug.coverage_runs,bug.date,bug.price_factor],[runId,fixed,extras,runCost,'list',runs,runs,date,priceFactor]);
  assert.equal(create().reliableBugs(model).length,reliable);
  near(create().metricValue(model,'bugs'),runCost * (priceFactor ?? 1) / (2 * model.multiplier) / fixed);
  near(create(data,'intelligence',0,true).metricValue(model,'bugs'),runCost * (priceFactor ?? 1) / (2 * model.multiplier) / (fixed + extras));
}
assert.deepEqual(data.filter(model => model.model.startsWith('Gemini')).map(model => model.id.replace('antigravity-','')),['carbon-high','carbon-low','carbon-medium','neon-low','neon-medium','neon-high','neon-xhigh','hydrogen-low','hydrogen-medium','hydrogen-high','hydrogen-xhigh']);
// Neon draws the measured $600/week Ultra 5x Gemini pool at 1× its API price; Carbon draws it at 3×, or $200/week.
const neonMultiplier = Math.round(600 * (30.4375 / 7) / 99.99 * 10) / 10;
assert.equal(neonMultiplier,26.1);
// Carbon's launch discount ended 30 November, so every Gemini task cost uses AA's standard prices.
const atApiPrice = model => ['Gemini 4 Neon','Gemini 4 Hydrogen'].includes(model.model);
for(const model of data.filter(model => model.model.startsWith('Gemini'))){
  assert.deepEqual([model.provider,model.multiplier,model.taskPriceFactor],['Antigravity',atApiPrice(model) ? neonMultiplier : carbon.multiplier,1]);
  assert.ok(model.sourceNote.includes('$120/week') && model.sourceNote.includes('52.2×') && model.sourceNote.includes('default agent'));
}
// Tiers: Pro's merged pool is about $120/week, Ultra 20x is interpolated at 4× Ultra 5x, and Plus is interpolated by price for Hydrogen only.
assert.equal(Math.round(120 * (30.4375 / 7) / 19.99 * 10) / 10,neonMultiplier);
assert.equal(Math.round(2400 * (30.4375 / 7) / 199.99 * 10) / 10,2 * neonMultiplier);
assert.equal(Math.round(800 * (30.4375 / 7) / 199.99 * 10) / 10,2 * carbon.multiplier);
assert.equal(Math.round(120 * 4.99 / 19.99 * (30.4375 / 7) / 4.99 * 10) / 10,neonMultiplier);
assert.ok(carbon.sourceNote.includes('Measured quota rate') && carbon.sourceNote.includes('3.00×') && carbon.sourceNote.includes('1 December') && carbon.sourceNote.includes('issues/2199') && carbon.sourceNote.includes('price_factor 2') && !carbon.sourceNote.includes('taskPriceFactor 0.5'));
for(const model of data.filter(model => model.model === 'Gemini 4 Neon')) assert.ok(model.sourceNote.includes('Measured quota rate') && model.sourceNote.includes('$600/week') && model.sourceNote.includes('26.1×') && model.sourceNote.includes('one account on one day'));
assert.equal(create().selectedTier(byId('fable-max')).name,'Max $100');
assert.equal(byId('luna-low').benchmarkCost,.0056);
assert.deepEqual(data.filter(m => m.id.startsWith('terra-')).map(m => m.benchmarkCost),[.07,.17,.26,.40,.96]);
for(const [id,fixed,extras,cost,reliable] of [['terra-low',6,5,.30,4],['terra-medium',7.3,7.3,.31,6],['terra-high',9.7,6.7,.56,7],['terra-xhigh',11.3,17,.75,5],['terra-max',40.7,48,3.88,25]]){
  const model = byId(id), bug = model.bugHunt;
  assert.deepEqual([bug.fixed,bug.extras,bug.cost_usd,bug.n_runs,bug.coverage_runs],[fixed,extras,cost,3,3]);
  assert.equal(create().reliableBugs(model).length,reliable);
}
// SemiAnalysis's 2 December grid, per plan fee. Fable is per allocated dollar: $2,460 / ($200 × 50%).
// Haiku Ultra carries Max. The historical GPT-6.2 Astra Plus estimate used Sol’s Plus/Pro $100 ratio.
// Wonder Contributor applies Spark's per-tier Contributor/Standard ratio to the measured Wonder Standard values.
const semiAnalysis = {
  Claude:{20:{'Claude Opus 5.5':58.9,'Claude Sonnet 5.5':41.9,'Claude Haiku 5.5':46.7},100:{'Claude Opus 5.5':57.3,'Claude Fable 5.2':24.6,'Claude Sonnet 5.5':42.1,'Claude Haiku 5.5':38.4},200:{'Claude Opus 5.5':58.6,'Claude Fable 5.2':24.6,'Claude Sonnet 5.5':42.7,'Claude Haiku 5.5':38.4}},
  ChatGPT:{20:{'GPT-6.2 Sol':9.3,'GPT-6.2 Astra':7.51},100:{'GPT-6.2 Sol':21.8,'GPT-6.2 Astra':17.6},200:{'GPT-6.2 Sol':22.4,'GPT-6.2 Astra':17.7},500:{'GPT-6.2 Sol':22.4,'GPT-6.2 Astra':16.7}},
  'Muse Standard':{5:{'Muse Wonder Standard':5.1},15:{'Muse Wonder Standard':8.1},50:{'Muse Wonder Standard':10.1},200:{'Muse Wonder Standard':10.1}},
  'Muse Contributor':{5:{'Muse Wonder Contributor':62.3},15:{'Muse Wonder Contributor':99.3},50:{'Muse Wonder Contributor':125},200:{'Muse Wonder Contributor':125}}
};
assert.equal(Math.round(2460 / (200 * .5) * 10) / 10,24.6);
for(const [fee,spark,sparkContributor] of [[5,5.6,68.4],[15,9.3,114],[50,11.1,137],[200,11.1,137]]) near(semiAnalysis['Muse Contributor'][fee]['Muse Wonder Contributor'],Number((semiAnalysis['Muse Standard'][fee]['Muse Wonder Standard'] * sparkContributor / spark).toPrecision(3)));
for(const [provider,fees] of Object.entries(semiAnalysis)) for(const [fee,values] of Object.entries(fees)){
  const tier = create().subscriptionTiers[provider].find(tier => tier.price === Number(fee));
  for(const [name,multiplier] of Object.entries(values)) for(const model of data.filter(model => model.model === name)) assert.equal(create().multiplierForTier(model,tier),multiplier);
}
const bestMeasured = name => Math.max(...Object.values(Object.values(semiAnalysis).find(fees => Object.values(fees).some(values => name in values))).map(values => values[name] ?? 0));
for(const model of data){
  if(model.provider === 'Kiro') continue;
  if(Object.values(semiAnalysis).some(fees => Object.values(fees).some(values => model.model in values))){
    assert.equal(model.multiplier,bestMeasured(model.model));
    assert.ok(model.sourceNote.includes('SemiAnalysis') && model.sourceNote.includes('2128294227326926985') && model.sourceNote.includes('anthropic-subscriptions-offer-5x'));
  }
  else if(model.model === 'GPT-6.3 Astra') assert.equal(model.multiplier,48.1);
  else if(model.model === 'GPT-6.1 Terra') assert.equal(model.multiplier,16.5);
  else if(model.model === 'GPT-6 Luna') assert.equal(model.multiplier,20.11);
  else if(model.provider === 'Claude') assert.fail('Every Claude model has a SemiAnalysis value: ' + model.id);
  else if(model.provider === 'ChatGPT') assert.fail('Every ChatGPT model has a multiplier source: ' + model.id);
}
assert.ok(byId('haiku-low').sourceNote.includes('unmeasured assumption'));
// Weight each mixed-effort meter sample by its non-Persistent usage at Standard API prices.
// Columns: monthly fee, meter points, total API dollars, fresh input, cached input, output (ordinary efforts).
const astraSamples = [
  [100,80,892.3995504,1079655,169478912,391439],
  [100,80,881.5049484,1224191,42246669,144211],
  [100,20,220.9693772,45239,1597030,14428],
  [200,11,208.3251856,168507,5840169,19868]
];
let weightedValue = 0, tokenWeight = 0;
for(const [fee,points,cost,fresh,cached,output] of astraSamples){
  const weight = fresh + cached * .05 + output * 5;
  weightedValue += weight * cost * 100 / points * 30.4375 / 7 / fee;
  tokenWeight += weight;
}
const astraPro = Math.round(weightedValue / tokenWeight * 100) / 100;
assert.equal(astraPro,48.1);
const astra63 = data.filter(m => m.model === 'GPT-6.3 Astra');
assert.deepEqual(astra63.map(m => m.reasoning),['Low','Medium','High','XHigh','Max']);
assert.deepEqual(astra63.map(m => !!m.bugHunt),[true,true,true,true,true]);
assert.equal(astraPro / 2,24.05);
for(const model of astra63) assert.ok(['Local Codex usage','non-Persistent','Plus and Pro $500 are inferred'].every(term => model.sourceNote.includes(term)));
assert.deepEqual(byId('muse-standard-max').bugHunt,byId('muse-contributor-max').bugHunt);
const fableRows = data.filter(m => m.model.startsWith('Claude Fable'));
assert.deepEqual(fableRows.map(m => m.reasoning),['Low','Medium','High','XHigh','Max']);
for(const [index, [fixed,extras,cost,runs,reliable]] of [
  [41,14.5,24.32,2,36],
  [41.5,17.5,26.55,2,36],
  [43,16.5,46.67,2,38],
  [49,16.7,61.01,3,37],
  [58,24.7,139.65,3,47]
].entries()){
  const model = fableRows[index], bug = model.bugHunt, effort = model.reasoning.toLowerCase();
  const slug = effort === 'max' ? 'claude-fable-5-2' : 'claude-fable-5-2-' + effort;
  assert.equal(model.model,'Claude Fable 5.2');
  assert.equal(model.aaSource,'https://artificialanalysis.ai/models/' + slug);
  assert.equal(bug.id,'Fable 5.2 (' + effort + ' effort) - mean of ' + runs);
  assert.deepEqual([bug.fixed,bug.extras,bug.cost_usd,bug.n_runs,bug.coverage_runs,bug.cost_kind],[fixed,extras,cost,runs,runs,'list']);
  assert.equal(create().reliableBugs(model).length,reliable);
}
// Muse Wonder uses SemiAnalysis's measured Standard values; Ember inherits Spark's by inference. Ember is Standard-only; Wonder Full has no API task cost.
assert.deepEqual(byId('muse-wonder-standard-max').bugHunt,byId('muse-wonder-contributor-max').bugHunt);
assert.deepEqual([byId('muse-wonder-standard-max').bugHunt.id,byId('muse-wonder-standard-max').bugHunt.fixed,byId('muse-wonder-standard-max').bugHunt.extras,byId('muse-wonder-standard-max').bugHunt.cost_usd,byId('muse-wonder-standard-max').bugHunt.n_runs],['Muse Wonder 1.0 (max effort, Muse Code, Meta API) - mean of 3',31.7,13.3,27.87,3]);
const newMuse = data.filter(m => /^Muse (Wonder|Ember) /.test(m.model));
assert.deepEqual(newMuse.map(m => [m.id,m.provider,m.reasoning,m.multiplier]),[['muse-wonder-standard-max','Muse Standard','Max',10.1],['muse-wonder-standard-high','Muse Standard','High',10.1],['muse-wonder-contributor-max','Muse Contributor','Max',125],['muse-wonder-contributor-high','Muse Contributor','High',125],['muse-ember-standard-max','Muse Standard','Max',11.1],['muse-ember-standard-xhigh','Muse Standard','XHigh',11.1],['muse-ember-1-1-standard-max','Muse Standard','Max',11.1]]);
const ember = byId('muse-ember-1-1-standard-max').bugHunt;
assert.deepEqual([ember.fixed,ember.extras,ember.cost_usd,ember.n_runs,ember.date],[34.8,71.2,.54,5,'2026-12-09']);
assert.ok(!calibrationEvidence.some(row => row.bugHunt.id === ember.id));
assert.ok(!data.some(m => m.model.includes('Wonder Full')));
// Kiro: only Ergo is compared; models with first-party subscriptions stay on those plans.
// Ergo's credit rates are 1.2x the per-1x rates issue 12082 measured on Claude models (input 9.82, cache read 2.655, output 297).
// AA's Ergo token cost breakdown (non-cache input, cache read, cache write, output, in API dollars) is priced both ways at $0.02 a credit.
near(11.784,1.2 * 9.82);near(3.186,1.2 * 2.655);near(356.4,1.2 * 297);
for(const [measured,multiplier] of [[[19.64,5.31,593],2],[[12.76,3.45,465],1.3]]){near(Math.round(measured[0] / multiplier * 100) / 100,9.82);assert.ok(Math.abs(measured[1] / multiplier - 2.655) < .002);}
const kiroRows = data.filter(model => model.provider === 'Kiro');
assert.deepEqual(kiroRows.map(model => model.id),['kiro-ergo']);
assert.ok(!data.some(model => model.provider !== 'Claude' && model.model.startsWith('Claude')));
const ergoRow = byId('kiro-ergo');
{
  const [nc,cr,cw,out] = [4.3,446.2,452.1,514.5];
  const credits = (nc / 1 + cw / 1.25) * 11.784 + cr / .03 * 3.186 + out / 3 * 356.4;
  assert.ok(Math.abs((nc + cr + cw + out) / (credits * .02) - ergoRow.multiplier) < .006,'Kiro Ergo multiplier');
  assert.ok(ergoRow.sourceNote.includes('issues/12082') && ergoRow.sourceNote.includes('$0.02'));
  for(const fee of [20,40,100,200]) assert.equal(create().multiplierForTier(ergoRow,create().subscriptionTiers.Kiro.find(tier => tier.price === fee)),ergoRow.multiplier);
  assert.equal(create().selectedTier(ergoRow).name,'Pro');
}
assert.deepEqual([ergoRow.reasoning,ergoRow.multiplier,ergoRow.bugHunt.id,ergoRow.bugHunt.fixed,ergoRow.bugHunt.extras,ergoRow.bugHunt.cost_usd,ergoRow.bugHunt.date],['Default',.63,'Ergo 1.0 - mean of 3',41,38.3,9.63,'2026-12-03']);
for(const [basis,facts] of Object.entries(expected.bases)){
  const api = create(data,basis), {context,calibration,bugIds,fixRate,bugCredit,bugPenalty,bugScore,metricValue,rating,pareto} = api;
  assert.equal(api.defaultIntelligenceFloor(),facts.defaultFloor);
  // The default is the lowest Medium score among GPT-6.2 Sol, Claude Opus 5.5 and Gemini 4 Neon (floored for Engineering's one-decimal volume).
  assert.equal(api.defaultIntelligenceFloor(),Math.floor(Math.min(...['sol-6-2-medium','opus-medium','antigravity-neon-medium'].map(id => api.intelligenceScore(byId(id),basis)))));
  assert.equal(data.filter(m => rating(m) >= facts.defaultFloor).length,facts.defaultTaskCount);
  assert.deepEqual(plain(pareto(data).map(m => m.id)),facts.allTaskFrontier);
  assert.deepEqual(plain(pareto(data.filter(m => rating(m) >= facts.defaultFloor)).map(m => m.id)),facts.defaultTaskFrontier);
  assert.deepEqual(plain(pareto(data.filter(m => metricValue(m,'bugs') !== null),'bugs').map(m => m.id)),expected.bugs.allBugFrontier);
  assert.equal(data.filter(m => bugScore(m) !== null).length,expected.bugs.bugCount);
  assert.equal(data.filter(m => bugScore(m) !== null && bugScore(m) < 0).length,0);
  assert.equal(calibration().evidenceSets,expected.bugs.evidenceSets);
  for(const id of bugIds) near(calibration().fieldRates[id],expected.bugs.fieldRates[id]);
  assert.equal(bugIds.filter(id => calibration().fieldRates[id] === 0).length,expected.bugs.neverFixed);
  assert.deepEqual(plain(api.intelligenceFloors()),basis === 'intelligence' ? [...new Set(data.map(m => m[basis]))].sort((a,b) => a-b) : [5,10,15,20,25,30,35,40,45,50,53,55,60,65,70]);
  for(const model of data){
    assert.equal(rating(model),api.intelligenceScore(model,basis));
    assert.equal(metricValue(model),expectedTasks(model));
    if(!model.bugHunt){assert.equal(bugScore(model),null);assert.equal(metricValue(model,'bugs'),null);continue;}
    near(bugScore(model),expected.bugs.scores[model.id]);
    near(bugCredit(model),bugIds.reduce((sum,id) => sum + (model.bugHunt.bug_hits[id] ?? 0) / model.bugHunt.n_runs * (1 - expected.bugs.fieldRates[id]),0));
    assert.equal(bugPenalty(model),0);
    near(metricValue(model,'bugs'),model.bugHunt.cost_usd * (model.bugHunt.price_factor ?? 1) / expectedMultiplier(model) / model.bugHunt.fixed);
  }
  assert.equal(api.defaultBugFloor,-Infinity);
  const probe = byId('sol-6-2-medium'), baseCost = metricValue(probe,'bugs');
  context.penaltyStrength = 1;
  const basePenalty = bugPenalty(probe);
  near(basePenalty,bugIds.reduce((sum,id) => sum + (1 - fixRate(probe,id)) * expected.bugs.fieldRates[id],0));
  // At strength 1 the difficulty bonus cancels: rating = mean planted fixes - field mean fixes.
  for(const model of data.filter(m => m.bugHunt)){
    const meanFixes = bugIds.reduce((sum,id) => sum + fixRate(model,id),0), fieldFixes = bugIds.reduce((sum,id) => sum + expected.bugs.fieldRates[id],0);
    near(bugScore(model),meanFixes - fieldFixes);
    assert.ok(Math.abs(meanFixes - model.bugHunt.fixed) <= .05);
  }
  assert.equal(data.filter(m => bugScore(m) !== null && bugScore(m) < 0).length,expected.bugs.negativeAtOne);
  for(const strength of [0,.25,1,2,4,1e6]){
    context.penaltyStrength = strength;
    near(bugPenalty(probe),strength * basePenalty);
    near(bugScore(probe),bugCredit(probe) - strength * basePenalty);
    assert.equal(metricValue(probe,'bugs'),baseCost);
    assert.ok(api.bugFloorSteps().length <= 21);
  }
  context.penaltyStrength = 0;
  context.controls['early-resets'].checked = true;
  for(const model of data){
    const factor = model.provider === 'ChatGPT' ? 3/7 : 1;
    assert.equal(api.resetCostFactor(model),factor);
    assert.equal(api.effectiveMultiplier(model),expectedMultiplier(model) / factor);
    assert.equal(metricValue(model),expectedTasks(model) / factor);
    if(model.bugHunt) near(metricValue(model,'bugs'),model.bugHunt.cost_usd * (model.bugHunt.price_factor ?? 1) / expectedMultiplier(model) / model.bugHunt.fixed * factor);
    if(model.bugHunt) near(bugScore(model),expected.bugs.scores[model.id]);
  }
  context.controls['early-resets'].checked = false;
  context.controls['include-extras'].checked = true;
  for(const model of data.filter(m => m.bugHunt)){
    near(metricValue(model,'bugs'),model.bugHunt.cost_usd * (model.bugHunt.price_factor ?? 1) / expectedMultiplier(model) / (model.bugHunt.fixed + model.bugHunt.extras));
    near(bugScore(model),expected.bugs.scores[model.id]);
  }
  assert.deepEqual(plain(pareto(data.filter(m => metricValue(m,'bugs') !== null),'bugs').map(m => m.id)),expected.bugs.allBugFrontierWithExtras);
  assert.equal(api.fixLabel(),'bug fixed');
  context.controls['include-extras'].checked = false;
  assert.equal(api.fixLabel(),'planted bug fixed');
  assert.equal(metricValue(probe),probe.tasks20);
  assert.equal(pareto([]).length,0);
  const tied = {intelligence:40,engineering:50,tasks20:100,multiplier:5,benchmarkCost:1};
  assert.equal(pareto([tied,{...tied}]).length,2);
  assert.equal(pareto([tied,{...tied,tasks20:102,multiplier:5.1}]).length,1);
  const costly = {...probe,bugHunt:{...probe.bugHunt,cost_usd:probe.bugHunt.cost_usd * 2}};
  assert.ok(api.dominates(probe,costly,'bugs'));
  assert.ok(!api.dominates(costly,probe,'bugs'));
  assert.equal(pareto([probe,costly],'bugs').length,1);
}
const runs = (n,hits,id) => ({bugHunt:{id,n_runs:n,coverage_runs:n,bug_hits:hits}});
// Field fix rates: bug 1 = (1 + 1 + 1/2) / 3, bug 2 = 1/3, bug 3 = 0. Shared evidence ids count once.
const synthetic = [runs(2,{1:2,2:2},'a'),runs(2,{1:2},'b'),runs(2,{1:1},'c'),runs(2,{1:1},'c')];
const sample = create(synthetic);
assert.equal(sample.calibration().evidenceSets,3);
near(sample.calibration().fieldRates['1'],5 / 6);near(sample.calibration().fieldRates['2'],1 / 3);assert.equal(sample.calibration().fieldRates['3'],0);
near(sample.calibration().weights['1'],1 / 6);near(sample.calibration().weights['2'],2 / 3);assert.equal(sample.calibration().weights['3'],1);
for(const [hits,score] of [[{1:2},1 / 6],[{2:2},2 / 3],[{1:2,2:2},5 / 6],[{2:1},1 / 3],[{3:2},1],[{},0]]) near(sample.bugScore(runs(2,hits,'x')),score);
assert.equal(sample.bugPenalty(runs(2,{1:2},'x')),0);
sample.context.penaltyStrength = 1;
near(sample.bugPenalty(runs(2,{1:2},'x')),1 / 3);
near(sample.bugScore(runs(2,{1:2},'x')),1 - (5 / 6 + 1 / 3));
near(sample.bugScore(runs(2,{2:1},'x')),1 / 3 - (5 / 6 + 1 / 2 * 1 / 3));
assert.ok(sample.bugScore(runs(2,{2:2},'x')) > sample.bugScore(runs(2,{2:1},'x')));
sample.context.penaltyStrength = 2;
assert.ok(sample.bugScore(runs(2,{1:2},'x')) > sample.bugScore(runs(2,{2:2},'x')));
for(const candidate of [{bugHunt:{n_runs:2,coverage_runs:1,bug_hits:{1:1}}},{bugHunt:{n_runs:0,coverage_runs:0,bug_hits:{}}}]) assert.equal(sample.bugScore(candidate),null);
sample.context.controls['intelligence-basis'].value = 'engineering';
near(sample.calibration().fieldRates['1'],5 / 6);
assert.equal(sample.reliableBugs(runs(1,{1:1},'x')).join(','),'1');
assert.equal(sample.reliableBugs({bugHunt:{n_runs:1,coverage_runs:0,bug_hits:{}}}),null);
assert.equal(sample.reliableBugs(runs(3,{1:3,2:2},'x')).join(','),'1');
const {chartX,chartY,labelPosition,shapes,effortOrder,markerPath} = runInNewContext(['chartX','chartY','labelPosition','shapes','effortOrder','polygon','markerPath'].map(declaration).join('\n') + '\n({chartX,chartY,labelPosition,shapes,effortOrder,markerPath})');
assert.equal(chartX(100,100,1100),82);assert.equal(chartX(1100,100,1100),940);assert.equal(chartX(600,100,1100),511);
near(chartX(1100,100,1100)-chartX(1000,100,1100),chartX(200,100,1100)-chartX(100,100,1100));
assert.equal(chartY(1,1000,1,true),458);assert.equal(chartY(1000,1000,1,true),38);assert.equal(chartY(0,1000,1,false),458);
assert.equal(chartY(.001,.1,.001,true,true),38);assert.equal(chartY(.1,.1,.001,true,true),458);
for(const [px,py,width,height] of [[82,458,120,14],[940,38,160,14],[400,250,100,14],[90,42,300,16]]){
  const [lx,ly] = labelPosition(px,py,width,height);assert.ok(lx >= 90 && lx + width <= 932 && ly-height >= 38 && ly <= 450);
}
assert.ok(labelPosition(200,200,150,14,true)[1]-14 > 200);
assert.deepEqual(plain(Object.keys(shapes).sort()),[...new Set(data.map(m => m.provider))].sort());
assert.equal(new Set(Object.values(shapes)).size,Object.keys(shapes).length);
assert.equal(new Set(Object.values(shapes).map(shape => markerPath(shape,0,0,5))).size,Object.keys(shapes).length);
assert.deepEqual(plain(effortOrder),['Default','Low','Medium','High','XHigh','Max']);
assert.ok(code.includes('label.getBBox()') && html.includes('.chart-point[aria-pressed="true"] .chart-label'));
assert.ok(!html.includes('id="provider"') && !html.includes('id="scale"'));
assert.ok(readme.includes('https://nishimura-katsuo.github.io/subscription-value/'));
assert.ok(readme.includes('https://artificialanalysis.ai/indexes/engineering'));
assert.ok(readme.includes('v5') && readme.includes('**64 configurations**') && readme.includes('**60 configurations have complete Bug Hunt evidence in this snapshot and 4 are tasks-only'));
console.log('Report checks passed: 64 exact v5.0.2 inputs, Kiro credit conversions, both bases and full frontiers, 60 evidence records, 167 calibration evidence sets, hit-rate bug weights, penalty identities, planted and extras costs, task conversion, resets, search, and chart geometry.');

// Cost ranges filter known plan prices and choose the best multiplier per configuration.
const tierAPI = create(), sol = byId('sol-6-2-medium');
const grok = byId('grok-high');
const standard = byId('muse-standard-max'), contributor = byId('muse-contributor-max');
const fable = byId('fable-max'), sonnet = byId('sonnet-high');
const costOptions = [...html.match(/<select[^>]*id="budget"[^>]*>([\s\S]*?)<\/select>/)[1].matchAll(/<option value="([^" ]+)"( selected)?>([^<]+)<\/option>/g)];
assert.deepEqual(costOptions.map(option => option[1]),['best','5','15','30','60','100','500']);
assert.equal(costOptions.find(option => option[2])[1],'best');
assert.deepEqual(costOptions.map(option => option[3]),['Any price','$5','$8–$15','$19–$30','$39–$60','$99–$100','$199–$500']);
for(const [model,price,multiplier] of [[grok,200,41.4],[standard,50,11.1],[contributor,50,137],[carbon,199.99,17.4],[byId('antigravity-neon-high'),199.99,52.2],[byId('antigravity-hydrogen-low'),199.99,52.2],[fable,100,24.6],[sonnet,200,42.7],[byId('opus-medium'),20,58.9],[byId('haiku-low'),20,46.7],[sol,200,22.4],[byId('astra-6-3-max'),100,48.1],[byId('muse-wonder-standard-max'),50,10.1],[byId('muse-wonder-contributor-max'),50,125]]){
  assert.equal(tierAPI.selectedTier(model).price,price);
  near(tierAPI.tierMultiplier(model),multiplier);
}
tierAPI.context.budget = 15;
assert.equal(tierAPI.selectedTier(grok),undefined);
assert.equal(tierAPI.matchesCostRange(grok),false);
// Plus only admits its documented fixed Medium effort; no such source configuration is ranked.
const mediumScenario = {...grok,reasoning:'Medium'};
assert.equal(tierAPI.selectedTier(mediumScenario).price,8);
near(tierAPI.tierMultiplier(mediumScenario),20.7);
// GPT-6.2 Sol is measured on every tier; its per-dollar Plus/Pro ratios scale Terra and Luna from Plus.
const chatTier = fee => tierAPI.subscriptionTiers.ChatGPT.find(tier => tier.price === fee);
const solRatio = fee => chatTier(fee).multipliers['GPT-6.2 Sol'] / chatTier(20).multipliers['GPT-6.2 Sol'];
near(solRatio(100),21.8 / 9.3);
near(solRatio(200),22.4 / 9.3);
for(const model of astra63) for(const [fee,value] of [[20,24.05],[100,48.1],[200,48.1],[500,48.1]]) {
  assert.equal(tierAPI.multiplierForTier(model,chatTier(fee)),value);
  assert.ok(model.sourceNote.includes(value.toFixed(2) + '×'));
}
for(const [id,plus,pro100,pro200] of [['terra-low',6.85,16.06,16.5],['luna-low',8.35,19.57,20.11]]){
  const model = byId(id);
  for(const fee of [20,100,200,500]){
    const multiplier = tierAPI.multiplierForTier(model,chatTier(fee));
    assert.equal(multiplier,fee === 20 ? plus : fee === 100 ? pro100 : pro200);
    assert.equal(multiplier,Math.round(plus * solRatio(fee) * 100) / 100);
  }
  assert.equal(model.multiplier,pro200);
  assert.ok(model.sourceNote.includes('six windows per week') && model.sourceNote.includes('1xhhrxs') && model.sourceNote.includes('2128294227326926985') && !model.sourceNote.includes('2 × (fee'));
}
for(const model of data.filter(model => model.provider === 'Claude' && /Claude (Sonnet|Haiku)/.test(model.model))) assert.ok(model.sourceNote.includes("uses SemiAnalysis's measured multipliers") && !model.sourceNote.includes('inferred from the adopted Opus'));
const neon = byId('antigravity-neon-high'), hydrogen = byId('antigravity-hydrogen-low');
const expectedRanges = [
  [5,[[standard,5,5.6],[contributor,5,68.4],[byId('muse-wonder-standard-max'),5,5.1],[byId('muse-wonder-contributor-max'),5,62.3],[hydrogen,4.99,26.1]]],
  [15,[[standard,15,9.3],[contributor,15,114],[byId('muse-wonder-standard-max'),15,8.1],[byId('muse-wonder-contributor-max'),15,99.3]]],
  [30,[[sol,20,9.3],[byId('astra-6-3-max'),20,24.05],[byId('terra-max'),20,6.85],[grok,30,22.08],[sonnet,20,41.9],[byId('opus-medium'),20,58.9],[byId('haiku-low'),20,46.7],[neon,19.99,26.1],[hydrogen,19.99,26.1],[carbon,19.99,8.7],[byId('kiro-ergo'),20,.63]]],
  [60,[[standard,50,11.1],[contributor,50,137],[byId('muse-wonder-standard-max'),50,10.1],[byId('muse-wonder-contributor-max'),50,125],[byId('kiro-ergo'),40,.63]]],
  [100,[[sol,100,21.8],[byId('astra-6-3-max'),100,48.1],[byId('terra-max'),100,16.06],[grok,100,24.84],[carbon,99.99,8.7],[neon,99.99,26.1],[sonnet,100,42.1],[byId('opus-medium'),100,57.3],[byId('haiku-low'),100,38.4],[fable,100,24.6],[byId('kiro-ergo'),100,.63]]],
  [500,[[sol,200,22.4],[byId('astra-6-3-max'),200,48.1],[byId('terra-max'),200,16.5],[grok,200,41.4],[standard,200,11.1],[contributor,200,137],[byId('muse-wonder-standard-max'),200,10.1],[sonnet,200,42.7],[byId('opus-medium'),200,58.6],[byId('haiku-low'),200,38.4],[fable,200,24.6],[carbon,199.99,17.4],[neon,199.99,52.2],[byId('kiro-ergo'),200,.63]]]
];
// Plus admits Hydrogen only; every other Gemini model is unavailable below Pro.
tierAPI.context.budget = 5;
assert.deepEqual(data.filter(model => model.provider === 'Antigravity' && tierAPI.matchesCostRange(model)).map(model => model.model),Array(4).fill('Gemini 4 Hydrogen'));
for(const [range,entries] of expectedRanges){
  tierAPI.context.budget = range;
  const allowed = new Set(entries.map(([model]) => model.provider));
  const matching = data.filter(tierAPI.matchesCostRange);
  assert.ok(matching.length && matching.every(model => allowed.has(model.provider)));
  for(const [model,price,multiplier] of entries){
    assert.ok(tierAPI.matchesCostRange(model));
    assert.equal(tierAPI.selectedTier(model).price,price);
    near(tierAPI.tierMultiplier(model),multiplier);
    near(tierAPI.metricValue(model),20 * Math.round(multiplier / model.benchmarkCost * 10) / 10);
    if(model.bugHunt) near(tierAPI.costPerBug(model),model.bugHunt.cost_usd * (model.bugHunt.price_factor ?? 1) / multiplier / model.bugHunt.fixed);
  }
  assert.ok(data.filter(model => !allowed.has(model.provider)).every(model => !tierAPI.matchesCostRange(model)));
  assert.equal(tierAPI.matchesCostRange(sonnet),[30,100,500].includes(range));
  for(const model of matching){
    const price = tierAPI.selectedTier(model).price, [low,high] = tierAPI.costRanges[range];
    assert.ok(price >= low && price <= high);
    assert.ok(!tierAPI.tierLabel(model).includes('above cost range'));
  }
}
for(const [range,price] of [[30,20],[100,100],[500,200]]){
  tierAPI.context.budget = range;
  for(const model of data.filter(model => model.provider === 'Claude')){
    if(price === 20 && model.model === 'Claude Fable 5.2'){assert.equal(tierAPI.matchesCostRange(model),false);continue;}
    assert.equal(tierAPI.selectedTier(model).price,price);
    assert.equal(tierAPI.tierMultiplier(model),semiAnalysis.Claude[price][model.model]);
  }
}
// Multiple prices in one range must maximize value rather than prefer the highest price.
tierAPI.subscriptionTiers.ChatGPT.push({price:300,name:'Test',factor:1.5});
tierAPI.context.budget = 500;
assert.equal(tierAPI.selectedTier(sol).price,300);
near(tierAPI.tierMultiplier(sol),22.4 * 1.5);
tierAPI.subscriptionTiers.ChatGPT.pop();
assert.equal(tierAPI.selectedTier(sol).price,200);
tierAPI.context.budget = 30;
const lowCost = tierAPI.costPerBug(sol), ratingBefore = tierAPI.bugScore(sol);
tierAPI.context.budget = 100;
near(tierAPI.costPerBug(sol),lowCost * 9.3 / 21.8);
assert.equal(tierAPI.bugScore(sol),ratingBefore);
tierAPI.context.controls['early-resets'].checked = true;
near(tierAPI.effectiveMultiplier(sol),21.8 * 7 / 3);
near(tierAPI.costPerBug(sol),lowCost * 9.3 / 21.8 * 3 / 7);
assert.ok(matchesSearch(grok,'cursor') && matchesSearch(grok,'xai'));
console.log('Cost range checks passed: Best, strict range eligibility, per-model maxima, ties, within-range maxima, task rounding, bug costs, and reset composition.');
// Drain Illusion: weekly quota tasks (plan work) vs. single-thread hours until empty, across ~$200 plans (Any price) and every tier band.
{
  const drain = create(), weekly = (multiplier,price,share = 1) => multiplier * price * share * 7 / 30.4375;
  for(const model of data) assert.ok(model.aaOutputSpeed > 0 && model.aaTimeToFirstToken > 0 && model.aaOutputTokensPerTask > 0 && Number.isFinite(model.aaOutputTokensPerTask / model.aaOutputSpeed));
  // The other tabs still choose plans by multiplier.
  assert.equal(drain.selectedTier(byId('luna-low')).price,200);
  assert.equal(drain.selectedTier(byId('opus-high')).price,20);
  drain.context.controls.metric.value = 'drain';
  for(const budget of ['best',...Object.keys(drain.drainCostRanges).map(Number)]){
    drain.context.budget = budget;
    for(const model of data){
      const plan = drain.drainPlan(model);
      assert.equal(plan?.tier,drain.selectedTier(model),model.id + ' ' + budget);
      if(!plan){assert.equal(drain.metricValue(model,'drain'),null);assert.equal(drain.rating(model,'drain'),null);continue;}
      assert.equal(drain.metricValue(model,'drain'),plan.drainHours);
      assert.equal(drain.rating(model,'drain'),plan.quotaTasks);
      assert.ok(drain.eligibleTiers(model).every(tier => drain.drainPlanWorth(model,tier) <= drain.drainPlanWorth(model,plan.tier) * (1 + 1e-12)),'Selected tier maximizes drainPlanWorth: ' + model.id + ' ' + budget);
    }
  }
  drain.context.budget = 'best';
  const check = (id,price,multiplier,share = 1) => {
    const model = byId(id), result = drain.drainPlan(model), seconds = model.aaOutputTokensPerTask / model.aaOutputSpeed, quota = weekly(multiplier,price,share) / model.benchmarkCost;
    assert.equal(result.tier.price,price,id);
    near(result.allowance,weekly(multiplier,price,share));
    near(result.quotaTasks,quota);
    near(result.drainHours,quota * seconds / 3600);
    near(result.burnPerHour,100 / result.drainHours);
    return result;
  };
  // Under Any price, every provider compares at its ~$200 flagship tier so total weekly quota and drain time stay apples-to-apples.
  check('astra-6-3-high',200,48.1);
  check('sol-6-2-medium',200,22.4);
  check('opus-high',200,58.6);
  check('fable-max',200,24.6,.5);
  check('antigravity-neon-high',199.99,52.2);
  check('kiro-ergo',200,.63);
  check('muse-standard-max',200,11.1);
  // Every explicit price band selects the highest weekly quota tier in that band.
  drain.context.budget = 5;
  check('antigravity-hydrogen-high',4.99,26.1);
  check('muse-standard-max',5,5.6);
  drain.context.budget = 15;
  check('muse-standard-max',15,9.3);
  drain.context.budget = 30;
  check('astra-6-3-high',20,24.05);
  check('opus-high',20,58.9);
  assert.equal(drain.drainPlan(byId('fable-max')),null);
  drain.context.budget = 60;
  check('muse-standard-max',50,11.1);
  drain.context.budget = 100;
  check('astra-6-3-high',100,48.1);
  check('fable-max',100,24.6,.5);
  drain.context.budget = 200;
  check('astra-6-3-high',200,48.1);
  check('opus-high',200,58.6);
  check('antigravity-neon-high',199.99,52.2);
  drain.context.budget = 500;
  check('astra-6-3-high',500,48.1);
  assert.equal(drain.drainPlan(byId('opus-high')),null);
  assert.equal(drain.drainPlan(byId('antigravity-neon-high')),null);
  drain.context.budget = 30;
  drain.context.controls['early-resets'].checked = true;
  near(drain.drainPlan(byId('astra-6-3-high')).allowance,weekly(24.05,20) * 7 / 3);
  drain.context.controls['early-resets'].checked = false;
  drain.context.budget = 'best';
  drain.context.controls.metric.value = 'tasks';
}
console.log('Drain Illusion checks passed: speed inputs, ~$200 Any-price baseline, all tier bands, Fable share, and resets.');
