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
  "noBugIds": ["muse-wonder-standard-high", "muse-wonder-contributor-high", "antigravity-helium-low", "antigravity-helium-medium", "antigravity-helium-high", "antigravity-helium-xhigh"],
  "firstTenTasks": [432, 404, 282, 172, 160, 36, 28, 1356, 908, 70],
  "bases": {
    "intelligence": {
      "defaultFloor": 45,
      "defaultTaskCount": 30,
      "allTaskFrontier": ["luna-low", "luna-medium", "haiku-low", "antigravity-helium-low", "muse-ember-1-1-standard-max", "astra-6-3-low", "antigravity-helium-medium", "sol-6-2-medium", "astra-6-3-medium", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max", "fable-max"],
      "defaultTaskFrontier": ["sol-6-2-medium", "astra-6-3-medium", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max", "fable-max"]
    },
    "engineering": {
      "defaultFloor": 48,
      "defaultTaskCount": 30,
      "allTaskFrontier": ["luna-low", "luna-medium", "haiku-low", "antigravity-helium-low", "terra-low", "muse-ember-1-1-standard-max", "astra-6-3-low", "antigravity-helium-medium", "sol-6-2-medium", "astra-6-3-medium", "astra-6-3-high", "astra-6-3-xhigh", "antigravity-neon-xhigh", "astra-6-3-max", "fable-xhigh", "fable-max"],
      "defaultTaskFrontier": ["sol-6-2-medium", "astra-6-3-medium", "astra-6-3-high", "astra-6-3-xhigh", "antigravity-neon-xhigh", "astra-6-3-max", "fable-xhigh", "fable-max"]
    }
  },
  "bugs": {
    "bugCount": 58,
    "evidenceSets": 167,
    "neverFixed": 19,
    "fieldRates": {"1": 0.0, "2": 0.001996007984031936, "3": 0.003992015968063872, "4": 0.0011976047904191617, "5": 0.0, "6": 0.009980039920159679, "7": 0.0, "8": 0.0, "9": 0.0, "10": 0.0, "11": 0.0, "12": 0.0, "13": 0.5806387225548902, "14": 0.0, "15": 0.00439121756487026, "16": 0.7624750499001995, "17": 0.18246364414029084, "18": 0.0, "19": 0.0, "20": 0.912375249500998, "21": 0.3252922725976618, "22": 0.6431137724550898, "23": 0.26843455945252354, "24": 0.06506986027944112, "25": 0.6602794411177645, "26": 0.32814371257485025, "27": 0.4936127744510978, "28": 0.32629027658967774, "29": 0.6005988023952096, "30": 0.9181636726546907, "31": 0.006387225548902195, "32": 0.1386370116909039, "33": 0.5735386370116909, "34": 0.5707442258340462, "35": 0.1634730538922156, "36": 0.1253493013972056, "37": 0.2749073282007414, "38": 0.10336469917308241, "39": 0.6600798403193613, "40": 0.38431708012546334, "41": 0.31114913031080693, "42": 0.08414599372683206, "43": 0.8005988023952095, "44": 0.4345309381237525, "45": 0.6533219275734246, "46": 0.17884231536926148, "47": 0.6849158825206729, "48": 0.0, "49": 0.696549757627602, "50": 0.7239520958083833, "51": 0.15731394354148845, "52": 0.024807527801539775, "53": 0.05933846592529227, "54": 0.0, "55": 0.11616766467065867, "56": 0.08089535215283718, "57": 0.013572854291417165, "58": 0.0, "59": 0.16909039064727688, "60": 0.5181351582549187, "61": 0.20199600798403194, "62": 0.6005988023952096, "63": 0.0, "64": 0.15489021956087826, "65": 0.004191616766467066, "66": 0.13855146849158825, "67": 0.016167664670658683, "68": 0.1029940119760479, "69": 0.1648987738808098, "70": 0.43992015968063874, "71": 0.6574850299401197, "72": 0.0, "73": 0.05725691474194468, "74": 0.16104932991160537, "75": 0.001996007984031936, "76": 0.9107784431137724, "77": 0.6696606786427145, "78": 0.21120615911035073, "79": 0.22338180781294553, "80": 0.3234673510122612, "81": 0.036555460507556314, "82": 0.4727972626176219, "83": 0.8920159680638723, "84": 0.7920159680638723, "85": 0.02155688622754491, "86": 0.0029940119760479044, "87": 0.048303393213572854, "88": 0.11137724550898205, "89": 0.01437125748502994, "90": 0.025149700598802397, "91": 0.2890219560878243, "92": 0.672797262617622, "93": 0.15868263473053892, "94": 0.14693470202452238, "95": 0.2631879098944967, "96": 0.22931280296549758, "97": 0.6403193612774452, "98": 0.7321357285429142, "99": 0.9401197604790419, "100": 0.7088679783290561, "101": 0.0, "102": 0.5935842600513259, "103": 0.0, "104": 0.0, "105": 0.11497005988023952},
    "scores": {"sonnet-high": 12.919532363843741, "opus-medium": 10.43735386370117, "opus-high": 11.036450907708392, "sonnet-xhigh": 14.081665240946677, "opus-xhigh": 13.56305484269556, "grok-high": 5.751040775591674, "grok-xhigh": 10.807162817222698, "sonnet-low": 5.436137249310902, "sonnet-medium": 7.646621043627031, "sonnet-max": 26.438522954091816, "opus-low": 6.657285429141717, "opus-max": 17.93896017488832, "luna-low": 0.8314418781484648, "luna-medium": 0.598003992015968, "luna-high": 1.807670373538637, "luna-xhigh": 5.741391502708868, "luna-max": 6.059195893926433, "haiku-low": 2.598232107214143, "haiku-medium": 2.814599372683205, "haiku-high": 4.110037068719704, "haiku-xhigh": 5.522117669423059, "haiku-max": 6.666509837467921, "grok-low": 5.240024712479802, "fable-low": 17.615169660678642, "fable-medium": 17.80115483319076, "fable-high": 19.135899629312803, "fable-xhigh": 24.146697082026424, "fable-max": 31.263739188290085, "muse-wonder-standard-max": 12.112850489497196, "muse-wonder-contributor-max": 12.112850489497196, "terra-low": 1.5200836422393307, "terra-medium": 2.452704115578367, "terra-high": 2.8282387605740897, "terra-xhigh": 3.301520767987834, "terra-max": 19.08788138009695, "antigravity-carbon-high": 30.970867788233058, "antigravity-carbon-low": 21.98927858568577, "antigravity-carbon-medium": 29.47423248740614, "antigravity-neon-low": 10.868054367455565, "antigravity-neon-medium": 19.99899249120806, "antigravity-neon-high": 30.791263187909895, "antigravity-neon-xhigh": 33.1618876532649, "antigravity-hydrogen-low": 2.9497291132021672, "antigravity-hydrogen-medium": 8.356468016348256, "antigravity-hydrogen-high": 10.326879574184963, "antigravity-hydrogen-xhigh": 13.47725501378196, "sol-6-2-low": 16.883794316129645, "sol-6-2-medium": 24.11540728067674, "sol-6-2-high": 25.7196749358426, "sol-6-2-xhigh": 25.35666761714666, "sol-6-2-max": 29.089763330481894, "astra-6-3-low": 26.853321927573425, "astra-6-3-medium": 27.906482273548143, "astra-6-3-high": 34.07232202262142, "astra-6-3-xhigh": 36.617308240661536, "astra-6-3-max": 37.980515160155875, "kiro-ergo": 18.373909324208725, "muse-ember-1-1-standard-max": 13.672865697177075},
    "negativeAtOne": 22,
    "allBugFrontier": ["luna-high", "antigravity-hydrogen-low", "luna-max", "muse-ember-1-1-standard-max", "sol-6-2-low", "sol-6-2-medium", "astra-6-3-low", "astra-6-3-medium", "sol-6-2-max", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max"],
    "allBugFrontierWithExtras": ["muse-ember-1-1-standard-max", "sol-6-2-low", "sol-6-2-medium", "sol-6-2-xhigh", "astra-6-3-low", "astra-6-3-medium", "sol-6-2-max", "astra-6-3-high", "astra-6-3-xhigh", "astra-6-3-max"]
  }
};
// Published v5.1 inputs and converted task costs through 18 December 2026.
const inputs = [
  ["sonnet-high",38,42,1.98,432,37.6668881691849,42.3722915418823,1.9795951107128391,1],
  ["opus-medium",45,50,2.91,404,44.7075793419515,49.9409787652406,2.911699442759619,1],
  ["opus-high",48,54,4.17,282,47.6419973115874,53.6286472261253,4.166621663755001,1],
  ["sonnet-xhigh",46,50,4.96,172,46.3952173084171,49.8806923716341,4.963604427944783,1],
  ["opus-xhigh",54,58,7.4,160,53.5729037882185,58.4804704962082,7.398021526556972,1],
  ["grok-high",33,39,11.31,36,33.307066149745,38.5987370935247,11.311905439521741,1],
  ["grok-xhigh",34,39,14.89,28,34.0058304066585,38.8944481520151,14.886069131806668,1],
  ["sonnet-low",23,31,0.63,1356,23.0915454560917,30.8582546804598,0.6284054090739423,1],
  ["sonnet-medium",28,34,0.94,908,27.8701246680907,34.4528949354984,0.9412243220212245,1],
  ["sonnet-max",52,55,12.25,70,51.9579804656421,55.0745439224761,12.248178830218317,1],
  ["opus-low",32,40,1.16,1016,31.7665146569328,40.1726076800142,1.1643154296254485,1],
  ["opus-max",55,61,12.22,96,55.1326026904028,60.864106518969,12.222114525505983,1],
  ["luna-low",9,18,0.0048,83792,8.92492523894711,17.7773721861472,0.00483402428209745,1],
  ["luna-medium",16,22,0.05,8044,16.2768997184439,22.3622954013406,0.052368066757022366,1],
  ["luna-high",19,24,0.11,3656,18.7714935364878,24.4656813857662,0.10592468312255197,1],
  ["luna-xhigh",21,26,0.16,2514,20.5705904258077,25.5900180159035,0.16002329633276635,1],
  ["luna-max",24,29,0.27,1490,24.3862418614957,29.3631150199439,0.26957120690112585,1],
  ["haiku-low",17,25,0.18,5188,17.1695616775473,24.9061696518553,0.18442353256215013,1],
  ["haiku-medium",22,29,0.46,2030,22.1049688065803,28.9880222153709,0.46256959898253514,1],
  ["haiku-high",26,32,0.84,1112,26.2634377735964,32.2496283422776,0.8364541133045714,1],
  ["haiku-xhigh",31,36,1.33,702,31.206458614232,36.0661542944606,1.3288692979632148,1],
  ["haiku-max",34,39,2.28,410,34.0514162343535,38.8196614171363,2.2806311846579312,1],
  ["grok-low",28,34,4.28,96,27.8133482552854,33.6553846357301,4.276149266602067,1],
  ["fable-low",51,58,3.74,132,50.6421645700685,57.8195550383642,3.7400687168296955,1],
  ["fable-medium",54,61,4.61,106,53.5376399869308,61.3433146337427,4.611611158657207,1],
  ["fable-high",58,65,11.0,44,58.0533971742478,65.0140078212573,11.003059116911079,1],
  ["fable-xhigh",59,66,18.26,26,58.9850085111108,66.0698803871592,18.259961335094822,1],
  ["fable-max",62,68,32.63,16,61.6210085199667,68.431438460763,32.62961090672733,1],
  ["muse-wonder-standard-max",40,46,7.83,26,39.8816962357532,45.6458623456312,7.8260777668118156,1],
  ["muse-wonder-standard-high",36,42,5.21,38,36.1362584986098,41.9722723462467,5.209641408775326,1],
  ["muse-wonder-contributor-max",40,46,7.83,320,39.8816962357532,45.6458623456312,7.8260777668118156,1],
  ["muse-wonder-contributor-high",36,42,5.21,480,36.1362584986098,41.9722723462467,5.209641408775326,1],
  ["terra-low",25,30,0.08,4126,25.0242179884643,30.420204613819,0.07827097824045087,1],
  ["terra-medium",34,38,0.2,1650,33.6983098706993,37.5372070183703,0.20366863960818793,1],
  ["terra-high",38,41,0.31,1064,37.9312786790921,41.1066632891538,0.31206547309018495,1],
  ["terra-xhigh",41,44,0.46,718,41.0686596540158,44.3884803800815,0.459187080196894,1],
  ["terra-max",47,49,1.08,306,46.9858536044553,49.4987558200134,1.0823609654084305,1],
  ["antigravity-carbon-high",55,60,8.8,20,55.1224907887534,59.7573616863706,8.799811008672666,1],
  ["antigravity-carbon-low",50,55,8.01,22,50.217171956498,54.877597055909,8.010827956072456,1],
  ["antigravity-carbon-medium",53,59,7.53,24,53.3946535244072,58.6238954556366,7.526251186771976,1],
  ["antigravity-neon-low",39,46,1.02,512,38.7964784032115,46.3408155762897,1.0164353217586686,1],
  ["antigravity-neon-medium",51,56,2.18,240,50.5078511325897,55.9989570729009,2.1792960661412897,1],
  ["antigravity-neon-high",57,61,4.39,118,56.8318463351923,61.23889781985,4.38868099517253,1],
  ["antigravity-neon-xhigh",59,63,7.52,70,59.1047350754494,63.3617321520503,7.520994304010371,1],
  ["antigravity-hydrogen-low",22,32,0.41,1274,22.0302924315659,31.6369475429061,0.41049526265382497,1],
  ["antigravity-hydrogen-medium",36,44,0.9,580,35.9804283726483,43.5582117144371,0.9025166145486208,1],
  ["antigravity-hydrogen-high",47,52,2.17,240,46.772830123134,52.0899181490603,2.1653767055079887,1],
  ["antigravity-hydrogen-xhigh",50,55,3.61,144,49.9286098794641,55.093706481014,3.606091858262653,1],
  ["antigravity-helium-low",25,34,0.21,2486,25.1091515509855,33.9537127489006,0.2093064343202253,1],
  ["antigravity-helium-medium",40,47,0.91,574,39.9245351842949,46.600879156853,0.9090321491124984,1],
  ["antigravity-helium-high",50,55,2.28,228,49.8110294411515,55.0259049310657,2.280243190094752,1],
  ["antigravity-helium-xhigh",55,59,3.8,138,54.7610961734445,59.3074609545438,3.7997387860125786,1],
  ["sol-6-2-low",36,40,0.22,2036,35.9125644548588,39.7175976919703,0.22011754333939446,1],
  ["sol-6-2-medium",48,51,0.47,954,47.8942122420326,51.1662935341937,0.47363610343910506,1],
  ["sol-6-2-high",51,54,0.65,690,51.0594778465979,54.3099445537314,0.6483269773873895,1],
  ["sol-6-2-xhigh",52,55,0.73,614,51.7941421673906,55.2609050962369,0.7326194437725491,1],
  ["sol-6-2-max",54,57,1.14,392,53.8089402758824,57.0967281532952,1.142096342383229,1],
  ["astra-6-3-low",39,44,0.41,2346,38.6282534911332,43.9777246664491,0.4077149403594932,1],
  ["astra-6-3-medium",54,56,1.2,802,53.6787721354343,55.5192019864205,1.2046366794000396,1],
  ["astra-6-3-high",58,61,2.39,402,57.6399601431962,60.5791658717184,2.391622841671564,1],
  ["astra-6-3-xhigh",59,62,3.37,286,58.9294033955331,61.6369293725877,3.366666878696268,1],
  ["astra-6-3-max",61,65,8.06,120,61.4582919833131,64.6138430936545,8.064724848786053,1],
  ["kiro-ergo",35,39,2.12,6,34.830384422829,39.1204232126396,2.122195154847888,1],
  ["muse-ember-1-1-standard-max",37,42,0.09,2466,37.0874483926278,41.5889550017544,0.08817109958071742,1]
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
  assert.equal(model.aaIndexVersion,'5.1');
  assert.equal(model.intelligence,Math.round(model.aaIntelligenceExact));
  assert.equal(model.engineering,Math.round(model.aaEngineeringExact));
  {const s = model.aaEngineeringSubScores, vals = [s.knowledge,s.science,s.reasoning,s.coding,s.knowledgeWork], w = [.3,.2,.2,.15,.15];assert.ok(vals.every(v => v > 0 && v <= 100));near(vals.reduce((sum,v,i) => sum + v * w[i],0),model.aaEngineeringExact);assert.equal(model.engineeringVolume,Math.round(Math.exp(vals.reduce((sum,v,i) => sum + w[i] * Math.log(v),0)) * 10) / 10);}
  const [checkDate,checkDay] = ['2026-12-18','18 December'];
  assert.ok(model.benchmarkCost > 0 && model.multiplier > 0 && model.aaSource && model.sourceDate === checkDate);
  assert.ok(model.sourceNote.includes('AA v5.1 and Engineering Index checked ' + checkDay + ' 2026') && !model.sourceNote.includes('v5.0.1'));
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
// Gemini rows: AA v5.1 values checked 18 December; Bug Hunt means of three (five for Neon High and XHigh). Carbon's runs were priced at launch rates, so price_factor 2 restates them at standard prices.
for(const [id,effort,general,engineering,cost,tasks,runId,fixed,extras,runCost,date,reliable,runs = 3] of [
  ['carbon-low','Low',50,55,8.01,22,'Gemini 4 Carbon (low effort, Antigravity CLI) - mean of 3',46,18,7.67,'2026-11-13',35],
  ['carbon-medium','Medium',53,59,7.53,24,'Gemini 4 Carbon (medium effort, Antigravity CLI) - mean of 3',56,46.7,24.95,'2026-11-10',48],
  ['carbon-high','High',55,60,8.8,20,'Gemini 4 Carbon (high effort, Antigravity CLI) - mean of 3',57.3,25,31.32,'2026-11-10',47],
  ['neon-low','Low',39,46,1.02,512,'Gemini 4 Neon (low effort, Antigravity CLI 1.5.20) - mean of 3',29.7,4.7,5.03,'2026-12-01',24],
  ['neon-medium','Medium',51,56,2.18,240,'Gemini 4 Neon (medium effort, Antigravity CLI 1.5.20) - mean of 3',44,24.3,11.26,'2026-12-01',36],
  ['neon-high','High',57,61,4.39,118,'Gemini 4 Neon (high effort, Antigravity CLI 1.5.20) - mean of 5',57.6,43.2,31.71,'2026-12-02',48,5],
  ['neon-xhigh','XHigh',59,63,7.52,70,'Gemini 4 Neon (xhigh effort, Antigravity CLI 1.5.20) - mean of 5',60.4,48.6,34.13,'2026-12-02',51,5],
  ['hydrogen-low','Low',22,32,0.41,1274,'Gemini 4 Hydrogen (low effort, Antigravity CLI) - mean of 3',10.3,6,.43,'2026-11-13',5],
  ['hydrogen-medium','Medium',36,44,0.9,580,'Gemini 4 Hydrogen (medium effort, Antigravity CLI) - mean of 3',24.7,17.7,2.1,'2026-11-13',16],
  ['hydrogen-high','High',47,52,2.17,240,'Gemini 4 Hydrogen (high effort, Antigravity CLI) - mean of 3',28.3,12.7,4.42,'2026-11-13',19],
  ['hydrogen-xhigh','XHigh',50,55,3.61,144,'Gemini 4 Hydrogen (xhigh effort, Antigravity CLI) - mean of 3',32.7,34.3,7.07,'2026-11-13',24]
]){
  const model = byId('antigravity-' + id), bug = model.bugHunt, priceFactor = model.model === 'Gemini 4 Carbon' ? 2 : undefined;
  assert.deepEqual([model.reasoning,model.intelligence,model.engineering,model.benchmarkCost,model.tasks20],[effort,general,engineering,cost,tasks]);
  near(model.benchmarkCost,Math.round(model.aaTaskCostExact * model.taskPriceFactor * 100) / 100);
  assert.deepEqual([bug.id,bug.fixed,bug.extras,bug.cost_usd,bug.cost_kind,bug.n_runs,bug.coverage_runs,bug.date,bug.price_factor],[runId,fixed,extras,runCost,'list',runs,runs,date,priceFactor]);
  assert.equal(create().reliableBugs(model).length,reliable);
  near(create().metricValue(model,'bugs'),runCost * (priceFactor ?? 1) / (2 * model.multiplier) / fixed);
  near(create(data,'intelligence',0,true).metricValue(model,'bugs'),runCost * (priceFactor ?? 1) / (2 * model.multiplier) / (fixed + extras));
}
assert.deepEqual(data.filter(model => model.model.startsWith('Gemini')).map(model => model.id.replace('antigravity-','')),['carbon-high','carbon-low','carbon-medium','neon-low','neon-medium','neon-high','neon-xhigh','hydrogen-low','hydrogen-medium','hydrogen-high','hydrogen-xhigh','helium-low','helium-medium','helium-high','helium-xhigh']);
// Neon draws the measured $600/week Ultra 5x Gemini pool at 1× its API price; Carbon draws it at 3×, or $200/week.
for(const effort of ['low','medium','high','xhigh']){
  const helium = byId('antigravity-helium-' + effort);
  const hydrogen = byId('antigravity-hydrogen-' + effort);
  assert.ok(helium.sourceNote.includes('No Helium measurement yet'));
  const api = create();
  assert.deepEqual(plain(api.eligibleTiers(helium).map(t => [t.price,api.multiplierForTier(helium,t)])),
    plain(api.eligibleTiers(hydrogen).map(t => [t.price,api.multiplierForTier(hydrogen,t)])));
}
const neonMultiplier = Math.round(600 * (30.4375 / 7) / 99.99 * 10) / 10;
assert.equal(neonMultiplier,26.1);
// Carbon's launch discount ended 30 November, so every Gemini task cost uses AA's standard prices.
const atApiPrice = model => ['Gemini 4 Neon','Gemini 4 Hydrogen','Gemini Helium'].includes(model.model);
for(const model of data.filter(model => model.model.startsWith('Gemini'))){
  assert.deepEqual([model.provider,model.multiplier,model.taskPriceFactor],['Antigravity',atApiPrice(model) ? neonMultiplier : carbon.multiplier,1]);
  assert.ok(model.sourceNote.includes('$120/week') && model.sourceNote.includes('52.2×') && model.sourceNote.includes('default agent'));
}
// Tiers: Pro's merged pool is about $120/week, Ultra 20x is interpolated at 4× Ultra 5x, and Plus is interpolated by price for Hydrogen and Helium.
assert.equal(Math.round(120 * (30.4375 / 7) / 19.99 * 10) / 10,neonMultiplier);
assert.equal(Math.round(2400 * (30.4375 / 7) / 199.99 * 10) / 10,2 * neonMultiplier);
assert.equal(Math.round(800 * (30.4375 / 7) / 199.99 * 10) / 10,2 * carbon.multiplier);
assert.equal(Math.round(120 * 4.99 / 19.99 * (30.4375 / 7) / 4.99 * 10) / 10,neonMultiplier);
assert.ok(carbon.sourceNote.includes('Measured quota rate') && carbon.sourceNote.includes('3.00×') && carbon.sourceNote.includes('1 December') && carbon.sourceNote.includes('issues/2199') && carbon.sourceNote.includes('price_factor 2') && !carbon.sourceNote.includes('taskPriceFactor 0.5'));
for(const model of data.filter(model => model.model === 'Gemini 4 Neon')) assert.ok(model.sourceNote.includes('Measured quota rate') && model.sourceNote.includes('$600/week') && model.sourceNote.includes('26.1×') && model.sourceNote.includes('one account on one day'));
assert.equal(create().selectedTier(byId('fable-max')).name,'Max $100');
assert.equal(byId('luna-low').benchmarkCost,.0048);
assert.deepEqual(data.filter(m => m.id.startsWith('terra-')).map(m => m.benchmarkCost),[0.08, 0.2, 0.31, 0.46, 1.08]);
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
assert.equal(calibrationEvidence.filter(row => row.bugHunt.id.startsWith('Muse Spark 1.3 (max effort, Muse Code, Meta API)')).length,1);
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
assert.deepEqual(newMuse.map(m => [m.id,m.provider,m.reasoning,m.multiplier]),[['muse-wonder-standard-max','Muse Standard','Max',10.1],['muse-wonder-standard-high','Muse Standard','High',10.1],['muse-wonder-contributor-max','Muse Contributor','Max',125],['muse-wonder-contributor-high','Muse Contributor','High',125],['muse-ember-1-1-standard-max','Muse Standard','Max',11.1]]);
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
  assert.deepEqual(plain(api.intelligenceFloors()),basis === 'intelligence' ? [...new Set(data.map(m => m[basis]))].sort((a,b) => a-b) : [5,10,15,20,25,30,35,40,45,48,50,55,60,65]);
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
assert.ok(readme.includes('v5') && readme.includes('**64 configurations**') && readme.includes('**58 configurations have complete Bug Hunt evidence in this snapshot and 6 are tasks-only'));
console.log('Report checks passed: 64 exact v5.1 inputs, Kiro credit conversions, both bases and full frontiers, 58 evidence records, 167 calibration evidence sets, hit-rate bug weights, penalty identities, planted and extras costs, task conversion, resets, search, and chart geometry.');

// Cost ranges filter known plan prices and choose the best multiplier per configuration.
const tierAPI = create(), sol = byId('sol-6-2-medium');
const grok = byId('grok-high');
const standard = byId('muse-ember-1-1-standard-max'), contributor = byId('muse-wonder-contributor-max');
const fable = byId('fable-max'), sonnet = byId('sonnet-high');
const costOptions = [...html.match(/<select[^>]*id="budget"[^>]*>([\s\S]*?)<\/select>/)[1].matchAll(/<option value="([^" ]+)"( selected)?>([^<]+)<\/option>/g)];
assert.deepEqual(costOptions.map(option => option[1]),['best','5','15','30','60','100','500']);
assert.equal(costOptions.find(option => option[2])[1],'best');
assert.deepEqual(costOptions.map(option => option[3]),['Any price','$5','$8–$15','$19–$30','$39–$60','$99–$100','$199–$500']);
for(const [model,price,multiplier] of [[grok,200,41.4],[standard,50,11.1],[contributor,50,125],[carbon,199.99,17.4],[byId('antigravity-neon-high'),199.99,52.2],[byId('antigravity-hydrogen-low'),199.99,52.2],[fable,100,24.6],[sonnet,200,42.7],[byId('opus-medium'),20,58.9],[byId('haiku-low'),20,46.7],[sol,200,22.4],[byId('astra-6-3-max'),100,48.1],[byId('muse-wonder-standard-max'),50,10.1],[byId('muse-wonder-contributor-max'),50,125]]){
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
  [5,[[standard,5,5.6],[contributor,5,62.3],[byId('muse-wonder-standard-max'),5,5.1],[byId('muse-wonder-contributor-max'),5,62.3],[hydrogen,4.99,26.1]]],
  [15,[[standard,15,9.3],[contributor,15,99.3],[byId('muse-wonder-standard-max'),15,8.1],[byId('muse-wonder-contributor-max'),15,99.3]]],
  [30,[[sol,20,9.3],[byId('astra-6-3-max'),20,24.05],[byId('terra-max'),20,6.85],[grok,30,22.08],[sonnet,20,41.9],[byId('opus-medium'),20,58.9],[byId('haiku-low'),20,46.7],[neon,19.99,26.1],[hydrogen,19.99,26.1],[carbon,19.99,8.7],[byId('kiro-ergo'),20,.63]]],
  [60,[[standard,50,11.1],[contributor,50,125],[byId('muse-wonder-standard-max'),50,10.1],[byId('muse-wonder-contributor-max'),50,125],[byId('kiro-ergo'),40,.63]]],
  [100,[[sol,100,21.8],[byId('astra-6-3-max'),100,48.1],[byId('terra-max'),100,16.06],[grok,100,24.84],[carbon,99.99,8.7],[neon,99.99,26.1],[sonnet,100,42.1],[byId('opus-medium'),100,57.3],[byId('haiku-low'),100,38.4],[fable,100,24.6],[byId('kiro-ergo'),100,.63]]],
  [500,[[sol,200,22.4],[byId('astra-6-3-max'),200,48.1],[byId('terra-max'),200,16.5],[grok,200,41.4],[standard,200,11.1],[contributor,200,125],[byId('muse-wonder-standard-max'),200,10.1],[sonnet,200,42.7],[byId('opus-medium'),200,58.6],[byId('haiku-low'),200,38.4],[fable,200,24.6],[carbon,199.99,17.4],[neon,199.99,52.2],[byId('kiro-ergo'),200,.63]]]
];
// Plus admits Hydrogen and Helium; every other Gemini model is unavailable below Pro.
tierAPI.context.budget = 5;
assert.deepEqual(data.filter(model => model.provider === 'Antigravity' && tierAPI.matchesCostRange(model)).map(model => model.model),[...Array(4).fill('Gemini 4 Hydrogen'),...Array(4).fill('Gemini Helium')]);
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
  check('muse-ember-1-1-standard-max',200,11.1);
  // Every explicit price band selects the highest weekly quota tier in that band.
  drain.context.budget = 5;
  check('antigravity-hydrogen-high',4.99,26.1);
  check('muse-ember-1-1-standard-max',5,5.6);
  drain.context.budget = 15;
  check('muse-ember-1-1-standard-max',15,9.3);
  drain.context.budget = 30;
  check('astra-6-3-high',20,24.05);
  check('opus-high',20,58.9);
  assert.equal(drain.drainPlan(byId('fable-max')),null);
  drain.context.budget = 60;
  check('muse-ember-1-1-standard-max',50,11.1);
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
