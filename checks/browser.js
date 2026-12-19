// Run after report-code in a browser; throw if the comparison regresses.
(async () => {
  const get = id => document.getElementById(id);
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const change = (id, value, event = 'change') => {
    get(id).value = value;
    get(id).dispatchEvent(new Event(event));
  };
  const mode = name => document.querySelector('[data-metric="' + name + '"]').click();
  const rowCount = () => get('rows').querySelectorAll('.model-button').length;
  const assertRows = (expected,message) => assert([...get('rows').querySelectorAll('.model-button')].map(button => button.dataset.id).sort().join(',') === expected.map(model => model.id).sort().join(','),message);
  const taskModels = models.filter(model => metricValue(model,'tasks') !== null);
  const bugModels = models.filter(model => metricValue(model,'bugs') !== null);
  const defaultTasks = taskModels.filter(model => model.engineeringVolume >= 48);
  const familyMatch = model => /Haiku|Luna|Hydrogen/.test(model.model);
  const museTasks = taskModels.filter(model => model.provider === 'Muse Standard');
  const museBugs = bugModels.filter(model => model.provider === 'Muse Standard');
  // Tasks per $1 is the first and default tab, on load and after Reset all.
  assert(get('metric').value === 'tasks' && document.querySelector('[data-metric="tasks"]').getAttribute('aria-pressed') === 'true' && document.querySelector('[data-metric]').dataset.metric === 'tasks' && get('explorer-title').textContent === 'Benchmark tasks per $1', 'Tasks per $1 is the first and default tab');
  assert(get('drain-view-field').hidden && !get('task-scale-field').hidden && get('task-scale').value === 'linear', 'Tasks per $1 hides the Drain view selector and defaults to linear scale');
  // Log scale option on Tasks per $1 switches the vertical axis to logarithmic and resets back to linear.
  {
    const linearY = Number(get('chart').querySelector('.chart-point .point-dot').dataset.cy);
    change('task-scale','log');
    const logY = Number(get('chart').querySelector('.chart-point .point-dot').dataset.cy);
    assert(get('task-scale').value === 'log' && get('chart').querySelector('title').textContent.includes('logarithmic vertical scale') && !/NaN|Infinity/.test(get('chart').innerHTML) && logY !== linearY, 'Tasks per $1 log scale rescales points and updates chart title');
    change('task-scale','linear');
  }
  assert(get('intelligence-basis').value === 'engineering' && get('floor').value === '48', 'Engineering and its default floor are selected on load');
  assertRows(defaultTasks, 'Default Engineering task configurations');
  assert(get('budget').options[0].value === 'best' && get('budget').value === 'best' && budget === 'best' && estimate(shown[0]) === metricValue(shown[0],'tasks') / 20, 'Best is the first and default cost option, with values per subscription dollar');
  assert(get('task-sort-label').textContent.includes('Tasks per $1'), 'Default throughput labels use one dollar');
  assert(!get('provider'), 'The separate subscription picker is removed');
  const bestCases = [
    ['antigravity-neon-high',199.99,52.2],['antigravity-carbon-high',199.99,17.4],
    ['luna-low',200,20.11],['terra-max',200,16.5],
    [models.find(model => model.provider === 'X Subscription').id,200,41.4],
    ['muse-ember-1-1-standard-max',50,11.1],
    [models.find(model => model.provider === 'Muse Contributor').id,50,125],
    [models.find(model => model.model === 'Claude Sonnet 5.5').id,200,42.7],
    [models.find(model => model.model === 'Claude Haiku 5.5').id,20,46.7],
    [models.find(model => model.provider === 'Claude' && model.model.includes('Fable')).id,100,24.6],
    [models.find(model => model.model === 'Claude Opus 5.5').id,20,58.9],
    [models.find(model => model.model === 'GPT-6.2 Sol').id,200,22.4],
    [models.find(model => model.model === 'GPT-6.3 Astra').id,100,48.1],
    [models.find(model => model.model === 'Muse Wonder Standard').id,50,10.1],
    [models.find(model => model.model === 'Muse Wonder Contributor').id,50,125]
  ];
  for(const [id,price,multiplier] of bestCases){
    const model = models.find(model => model.id === id);
    assert(selectedTier(model)?.price === price && Math.abs(effectiveMultiplier(model) - multiplier) < 1e-10, 'Best chooses the model-specific multiplier and cheapest tie: ' + id);
  }
  const rangeRating = bugScore(models.find(model => model.id === 'sol-6-2-medium'));
  const knownRangeMatch = (model,amount) => {
    if(amount === 5) return model.provider.startsWith('Muse ') || ['Gemini 4 Hydrogen','Gemini Helium'].includes(model.model);
    if(amount === 15) return ['Muse Standard','Muse Contributor'].includes(model.provider);
    if(amount === 30) return ['ChatGPT','X Subscription','Claude','Antigravity','Kiro'].includes(model.provider) && model.model !== 'Claude Fable 5.2';
    if(amount === 60) return ['Muse Standard','Muse Contributor','Kiro'].includes(model.provider);
    if(amount === 100) return ['ChatGPT','X Subscription','Antigravity','Claude','Kiro'].includes(model.provider);
    return ['ChatGPT','X Subscription','Muse Standard','Muse Contributor','Claude','Antigravity','Kiro'].includes(model.provider);
  };
  for(const metric of ['tasks','bugs']){
    mode(metric);
    change('floor',metric === 'tasks' ? '0' : '-Infinity');
    for(const amount of [5,15,30,60,100,500]){
      change('search','','input');
      change('budget',String(amount));
      const expected = (metric === 'tasks' ? taskModels : bugModels).filter(model => knownRangeMatch(model,amount));
      assertRows(expected, 'Strict known-price membership in ' + metric + ' range ' + amount);
      change('search','pareto,chatgpt,claude,antigravity,muse,cursor','input');
      assert(shown.every(model => expected.includes(model)), 'Pareto and OR search cannot escape ' + metric + ' range ' + amount);
      assert(frontier.every(model => expected.includes(model)) && bugScore(models.find(model => model.id === 'sol-6-2-medium')) === rangeRating, 'Range restricts frontier without recalibrating bug ratings');
      get('frontier-only').click();
      assert(shown.every(model => expected.includes(model) && frontier.includes(model)), 'Frontier-only stays inside ' + metric + ' range ' + amount);
      get('frontier-only').click();
    }
  }
  get('reset').click();
  change('floor','0');
  change('search','claude','input');
  // SemiAnalysis's per-plan Claude values; Haiku's Ultra carries Max.
  const claudeTiers = {20:{'Claude Opus 5.5':58.9,'Claude Sonnet 5.5':41.9,'Claude Haiku 5.5':46.7},100:{'Claude Opus 5.5':57.3,'Claude Fable 5.2':24.6,'Claude Sonnet 5.5':42.1,'Claude Haiku 5.5':38.4},200:{'Claude Opus 5.5':58.6,'Claude Fable 5.2':24.6,'Claude Sonnet 5.5':42.7,'Claude Haiku 5.5':38.4}};
  for(const [amount,price] of [[30,20],[100,100],[500,200]]){
    change('budget',String(amount));
    assertRows(taskModels.filter(model => model.provider === 'Claude' && (price !== 20 || !model.model.includes('Fable'))), 'Included Claude models on the priced tier: ' + price);
    for(const model of shown){
      assert(selectedTier(model)?.price === price && effectiveMultiplier(model) === claudeTiers[price][model.model], 'Claude tiers use the measured multiplier for each model and plan: ' + model.id + ' at ' + price);
    }
  }
  const tierProbe4 = bugModels.find(model => model.provider === 'Muse Standard');
  change('search','muse standard','input');
  for(const metric of ['tasks','bugs']){
    mode(metric);
    for(const [amount,price,name,multiplier] of [[5,5,'Everyday',5.1],[15,15,'High Usage',8.1],[60,50,'Power Usage',10.1],[500,200,'Maximum',10.1],['best',50,'Power Usage',10.1]]){
      change('budget',String(amount));
      selectModel(tierProbe4.id);
      assert(shown.includes(tierProbe4) && selectedTier(tierProbe4)?.price === price && Math.abs(effectiveMultiplier(tierProbe4) - multiplier) < 1e-10, 'Muse ' + name + ' multiplier in ' + metric);
      assert(get('detail').textContent.includes(name) && get('detail').textContent.includes('$' + price + '/mo') && get('detail').textContent.includes(number(multiplier) + '×'), 'Muse tier and multiplier appear in ' + metric + ' details');
      const expected = metric === 'tasks' ? Math.round(multiplier / tierProbe4.benchmarkCost * 10) / 10 : tierProbe4.bugHunt.cost_usd * (tierProbe4.bugHunt.price_factor ?? 1) / multiplier / tierProbe4.bugHunt.fixed;
      assert(Math.abs(estimate(tierProbe4) - expected) < 1e-10, 'Muse ' + name + ' updates ' + metric + ' values');
    }
  }
  get('reset').click();
  const extraTier = {price:25,name:'Range maximization check',factor:3};
  subscriptionTiers.ChatGPT.push(extraTier,{price:18.99,name:'Below exact range',factor:4},{price:30.01,name:'Above exact range',factor:5});
  try {
    change('budget','30');
    assert(selectedTier(models.find(model => model.id === 'sol-6-2-medium')) === extraTier, 'A range maximizes multiplier while excluding prices just outside its exact bounds');
  } finally {
    subscriptionTiers.ChatGPT.splice(-3);
    get('reset').click();
  }
  change('floor','0');
  assertRows(taskModels, 'Removing the task floor shows all task configurations');
  const sol62 = taskModels.filter(model => model.model === 'GPT-6.2 Sol');
  change('search','GPT-6.2 Sol','input');
  assert(sol62.length === 5, 'Sol 6.2 has all five benchmark efforts');
  assertRows(sol62, 'Sol 6.2 search shows the task configurations');
  change('budget','30');
  assertRows(sol62, 'Sol 6.2 is eligible on Plus');
  assert(sol62.every(model => tierMultiplier(model) === 9.3), 'Sol 6.2 uses the measured post-fix Plus value');
  mode('bugs');
  assertRows(sol62, 'Sol 6.2 has Bug Hunt results at all five efforts');
  mode('tasks');
  change('floor','0');
  assert(!models.some(model => model.model === 'GPT-6.2 Astra'), 'Superseded GPT-6.2 Astra is off the charts');
  change('search','GPT-6.3 Astra','input');
  const astra63 = taskModels.filter(model => model.model === 'GPT-6.3 Astra');
  assert(astra63.length === 5 && astra63.every(model => tierMultiplier(model) === 24.05), 'Astra 6.3 uses the normalized Plus value at all five efforts');
  assert(!astra63.some(model => model.reasoning === 'Persistent') && ![...get('effort-max').options].some(option => option.value === 'Persistent'), 'Persistent mode is excluded until it can be measured');
  assertRows(astra63, 'Astra 6.3 search shows all five task configurations on Plus');
  change('budget','best');
  assert(astra63.every(model => tierMultiplier(model) === 48.1 && selectedTier(model).name === 'Pro $100'), 'Astra 6.3 uses the cheapest tied Pro tier in Best');
  assertRows(astra63, 'Astra 6.3 search shows all five task configurations in Best');
  mode('bugs');
  assertRows(astra63, 'Astra 6.3 has Bug Hunt results at all five efforts');
  mode('tasks');
  get('reset').click();
  change('floor','0');
  const carbonModels = taskModels.filter(model => model.model === 'Gemini 4 Carbon');
  const neonModels = taskModels.filter(model => model.model === 'Gemini 4 Neon');
  const hydrogenModels = taskModels.filter(model => model.model === 'Gemini 4 Hydrogen');
  const heliumModels = taskModels.filter(model => model.model === 'Gemini Helium');
  const geminiModels = [...carbonModels,...neonModels,...hydrogenModels,...heliumModels];
  change('search','gemini','input');
  assert(!models.some(model => model.model === 'Gemini 4 Argon') && carbonModels.length === 3 && neonModels.length === 4 && hydrogenModels.length === 4 && heliumModels.length === 4, 'Gemini has Carbon Low/Medium/High and Neon and Hydrogen Low/Medium/High/XHigh; Argon is retired');
  assertRows(geminiModels, 'Gemini search shows all published Carbon, Neon and Hydrogen configurations');
  change('search','antigravity','input');
  assertRows(geminiModels, 'Antigravity subscription search shows all four Gemini models');
  assert(get('detail').textContent.includes('Ultra 20x (interpolated)') && get('provider-legend').textContent.includes('Antigravity'), 'Best names the interpolated Ultra 20x tier and the legend is visible');
  change('budget','30');
  assertRows(geminiModels, 'Every Gemini configuration is on Pro');
  assert(geminiModels.every(model => selectedTier(model).price === 19.99), 'Pro is the $19–$30 Antigravity tier');
  change('budget','5');
  assertRows([...hydrogenModels,...heliumModels], 'Plus admits Hydrogen and Helium');
  change('budget','best');
  change('search','hydrogen','input');
  assertRows(hydrogenModels, 'Hydrogen has its own task results');
  assert(get('detail').textContent.includes('Measured quota rate') && get('detail').textContent.includes('Plus ($4.99)'), 'Hydrogen details disclose its rate and the Plus interpolation');
  change('search','carbon','input');
  assertRows(carbonModels, 'Carbon has its own task result');
  assert(get('detail').textContent.includes('Measured quota rate') && get('detail').textContent.includes('3.00×'), 'Carbon details disclose the measured quota rate');
  change('search','neon','input');
  assertRows(neonModels, 'Neon has its own task results');
  assert(get('detail').textContent.includes('Measured quota rate') && get('detail').textContent.includes('26.1×'), 'Neon details disclose its measured quota rate and multiplier');
  mode('bugs');
  assertRows(neonModels, 'Neon has bug results at all four efforts');
  change('search','gemini','input');
  assertRows([...carbonModels,...neonModels,...hydrogenModels], 'Helium has no Bug Hunt evidence yet');
  change('search','carbon','input');
  assertRows(carbonModels, 'Carbon Low, Medium and High have bug results');
  get('rows').querySelector('[data-id="antigravity-carbon-low"]').click();
  assert(get('detail').textContent.includes('doubled (price_factor 2) to standard prices') && get('detail').textContent.includes('taskPriceFactor 1'), 'Carbon details explain the standard-price task and bug bases');
  mode('tasks');
  change('search','haiku,luna,hydrogen','input');
  assertRows(taskModels.filter(familyMatch), 'Comma-separated search matches any requested model family');
  change('search',' , HaIkU ,, LuNa, hydrogen, ','input');
  assertRows(taskModels.filter(familyMatch), 'OR search ignores case, whitespace, and empty terms');
  mode('bugs');
  assertRows(bugModels.filter(familyMatch), 'OR search also filters bug results');
  change('search','chatgpt,hydrogen','input');
  assertRows(bugModels.filter(model => model.provider === 'ChatGPT' || model.model.includes('Hydrogen')), 'Subscription and model terms combine using OR');
  change('search','luna,no-such-configuration','input');
  assertRows(bugModels.filter(model => model.model.includes('Luna')), 'An unmatched alternative does not hide matching terms');
  get('reset').click();
  change('search','haiku,luna,hydrogen','input');
  assertRows(defaultTasks.filter(familyMatch), 'Intelligence floor still applies to OR searches');
  change('floor','0');
  change('search',' , , ','input');
  assertRows(taskModels, 'Only empty terms means no text filter');
  const usTasks = models.filter(model => model.country === 'United States' && model.tasks20 !== null).map(model => model.id).sort().join(',');
  for(const query of ['us','USA','United States']){
    change('search',query,'input');
    assert(shown.map(model => model.id).sort().join(',') === usTasks, 'US country alias matches exactly: ' + query);
  }
  change('search','grok,haiku','input');
  assert(shown.some(model => model.model.includes('Grok')) && shown.some(model => model.model.includes('Haiku')) && shown.every(model => model.model.includes('Grok') || model.model.includes('Haiku')), 'Model terms combine with OR');
  mode('bugs');
  change('search','grok','input');
  assert(shown.length > 0 && shown.every(model => model.model.includes('Grok')), 'Model search applies in bugs mode');
  change('search','muse standard','input');
  assertRows(museBugs, 'Subscription search includes all matching bug configurations');
  get('reset').click();
  change('search','sol','input');
  assert(shown.length > 0 && shown.every(model => model.model.includes('Sol') && model.engineeringVolume >= 48), 'Model search respects the intelligence floor');
  get('reset').click();
  const unfilteredTaskFrontier = pareto(models.filter(model => metricValue(model,'tasks') !== null));
  const unfilteredTaskIds = unfilteredTaskFrontier.map(model => model.id).sort().join(',');
  const aboveDefaultFloor = unfilteredTaskFrontier.filter(model => model.engineeringVolume >= 48);
  const aboveDefaultIds = aboveDefaultFloor.map(model => model.id).sort().join(',');
  assert(unfilteredTaskFrontier.some(model => model.engineeringVolume < 48), 'Fixture distinguishes unfiltered frontier from the default floor');
  for(const term of ['pareto',' PaReTo ']){
    change('search',term,'input');
    assert(shown.map(model => model.id).sort().join(',') === aboveDefaultIds, 'Pareto search uses global membership and respects the default intelligence floor: ' + term);
    assert([...document.querySelectorAll('.chart-point')].every(point => point.classList.contains('optimal')), 'Pareto search plots only frontier points');
    assert(document.querySelector('#chart > polyline:not(.effort-line)'), 'Pareto frontier line remains visible');
  }
  change('floor','0');
  assert(shown.map(model => model.id).sort().join(',') === unfilteredTaskIds, 'Lowering the floor restores every global frontier point');
  change('floor','50');
  const aboveRaisedFloor = unfilteredTaskFrontier.filter(model => model.engineeringVolume >= 50);
  assert(shown.map(model => model.id).sort().join(',') === aboveRaisedFloor.map(model => model.id).sort().join(','), 'Global frontier respects a raised intelligence floor');
  assert(document.querySelector('#chart > polyline:not(.effort-line)').getAttribute('points').split(' ').length === aboveRaisedFloor.length, 'Frontier line includes only points above the intelligence floor');
  assert(get('chart-status').textContent.includes('best tradeoffs for this price range'), 'Cost-range frontier scope is visible');
  get('reset').click();
  change('search','','input');
  assertRows(defaultTasks, 'Clearing the keyword restores all matches');
  assert(!get('frontier-only').checked, 'Clearing the keyword preserves checkbox state');
  change('search','grok,haiku','input');
  const ordinaryMatches = shown.map(model => model.id);
  change('search','grok,haiku,pareto','input');
  assert(shown.map(model => model.id).sort().join(',') === [...new Set([...ordinaryMatches,...aboveDefaultFloor.map(model => model.id)])].sort().join(','), 'Pareto adds global frontier points above the floor to other OR matches');
  assert(frontier.map(model => model.id).sort().join(',') === aboveDefaultIds, 'Other search terms do not recalculate global frontier membership');
  mode('bugs');
  const unfilteredBugFrontier = pareto(models.filter(model => metricValue(model,'bugs') !== null),'bugs');
  assert(unfilteredBugFrontier.every(model => shown.includes(model)) && frontier.map(model => model.id).sort().join(',') === unfilteredBugFrontier.map(model => model.id).sort().join(','), 'Bugs mode uses its own full-dataset frontier');
  assert(document.querySelector('#chart > polyline:not(.effort-line)').getAttribute('points').split(' ').length === unfilteredBugFrontier.length, 'The entire unfiltered bug frontier line is drawn');
  change('floor','20');
  assert(frontier.map(model => model.id).sort().join(',') === unfilteredBugFrontier.filter(model => bugScore(model) >= 20).map(model => model.id).sort().join(',') && shown.every(model => bugScore(model) >= 20), 'Global bug frontier also respects the active rating floor');
  get('early-resets').click();
  assert(frontier.map(model => model.id).sort().join(',') === pareto(models.filter(model => metricValue(model,'bugs') !== null),'bugs').filter(model => bugScore(model) >= 20).map(model => model.id).sort().join(','), 'Global frontier responds to reset scenarios while retaining the selected floor');
  get('reset').click();
  get('frontier-only').click();
  change('search','pareto','input');
  change('search','','input');
  assert(get('frontier-only').checked && shown.every(model => frontier.includes(model)), 'Keyword changes preserve a manually selected frontier-only checkbox');
  get('reset').click();
  const taskFloors = [...get('floor').options].map(option => Number(option.value));
  assert(taskFloors.join(',') === '0,5,10,15,20,25,30,35,40,45,48,50,55,60,65', 'Engineering floor covers 5-point steps plus the floored Opus Medium default');
  change('floor', '40');
  assert([...get('rows').querySelectorAll('tr')].every(row => Number(row.cells[4].textContent) >= 40), 'New AA floor cutoff filters configurations');
  change('floor', '50');
  mode('tasks');
  assert(get('floor').value === '50', 'Clicking the active metric preserves filters');
  get('reset').click();
  assert([...get('floor').options].map(option => Number(option.value)).join(',') === taskFloors.join(','), 'Reset restores generated AA floors');
  change('search', 'GPT-6.2 Sol', 'input');
  const baseTasks = estimate(shown[0]), baseMultiplier = effectiveMultiplier(shown[0]);
  get('early-resets').click();
  assert(Math.abs(estimate(shown[0]) / baseTasks - 7 / 3) < 1e-12, 'Early resets increase ChatGPT throughput');
  assert(Math.abs(effectiveMultiplier(shown[0]) / baseMultiplier - 7 / 3) < 1e-12, 'Early resets update the effective multiplier');
  mode('bugs');
  const adjustedBugCost = estimate(shown[0]);
  get('early-resets').click();
  assert(Math.abs(adjustedBugCost / estimate(shown[0]) - 3 / 7) < 1e-12, 'Early resets reduce ChatGPT bug cost');
  get('early-resets').click();
  get('reset').click();
  assert(!get('early-resets').checked, 'Reset disables early resets');
  change('floor','0');
  change('search','grok build','input');
  assert(shown.length === 3 && shown.every(model => model.provider === 'X Subscription'), 'Grok Build search finds the first-party X route');
  change('search','cursor','input');
  assert(shown.length === 3 && shown.every(model => model.provider === 'X Subscription'), 'Cursor search finds the new X Subscription route');
  change('budget','15');
  assertRows([], 'X Plus excludes Low/High/XHigh because it fixes Medium effort');
  mode('bugs');
  assertRows([], 'X Plus also excludes incompatible effort configurations in bugs mode');
  mode('tasks');
  for(const [amount,multiplier,tier] of [[30,22.08,'Premium'],[100,24.84,'Super'],[500,41.4,'Ultra']]){
    change('budget',String(amount));
    assert(Math.abs(effectiveMultiplier(shown[0]) - multiplier) < 1e-10, 'X tier updates its multiplier');
    assert(get('detail').textContent.includes(tier + ' (provisional)'), 'X tier is visibly provisional');
    assert(get('task-sort-label').textContent.includes('Tasks per $1'), 'X budget keeps task units normalized');
  }
  get('reset').click();
  change('floor','0');
  change('search','ember','input');
  change('budget','5');
  assert(effectiveMultiplier(shown[0]) === 5.6, 'Muse Everyday applies in the $5 range');
  change('budget','15');
  assert(effectiveMultiplier(shown[0]) === 9.3, 'Muse High applies exactly at its price');
  change('budget','60');
  assert(effectiveMultiplier(shown[0]) === 11.1 && get('detail').textContent.includes('Power Usage'), 'Muse Power updates multiplier and tier details');
  change('budget','500');
  assert(effectiveMultiplier(shown[0]) === 11.1 && get('detail').textContent.includes('Maximum'), 'Muse Maximum retains the derived per-dollar value');
  change('budget','5');
  change('search','chatgpt','input');
  assertRows([], 'A search cannot admit a subscription with no tier inside the range');
  assert(get('detail').textContent.includes('No matching models') && get('export').disabled, 'An empty cost range has guidance and disables export');
  get('reset').click();
  change('search','GPT-6.2 Sol','input');
  change('budget','30');
  const tierProbe = shown[0], lowTierTasks = estimate(tierProbe), lowTierBugs = costPerBug(tierProbe);
  assert(effectiveMultiplier(tierProbe) === 9.3 && lowTierTasks > 0, 'The $19–$30 range uses ChatGPT Plus');
  change('budget','60');
  assertRows([], 'ChatGPT Plus is excluded from the $39–$60 range');
  change('budget','100');
  assert(effectiveMultiplier(tierProbe) === 21.8 && Math.abs(costPerBug(tierProbe) / lowTierBugs - 9.3 / 21.8) < 1e-12, 'Pro $100 uses its measured multiplier and bug cost scales inversely');
  assert(get('detail').textContent.includes('ChatGPT Pro · $100/mo'), 'Details show selected tier');
  mode('bugs');
  change('budget','30');
  assert(effectiveMultiplier(tierProbe) === 9.3 && !get('budget').closest('label').hidden, 'Budget affects bugs mode');
  mode('tasks');
  change('search','','input');
  const validValue = document.querySelector('.detail-value').textContent;
  for (const invalid of ['', '0', '1001']) {
    change('budget', invalid);
    assert(!get('budget-error').hidden, 'Invalid spend has visible feedback: ' + invalid);
    assert(get('budget').getAttribute('aria-invalid') === 'true', 'Invalid spend is exposed to assistive technology');
    assert(document.querySelector('.detail-value').textContent === validValue, 'Invalid spend retains last valid estimate');
  }
  change('budget', 'best');
  assert(get('budget-error').hidden, 'Valid spend clears feedback');
  mode('bugs');
  assertRows(bugModels, 'Bug mode includes all rated configurations');
  assert(get('floor').value === '-Infinity', 'Bug mode defaults to no floor');
  assert(!get('penalty').closest('.option').hidden && get('penalty').value === '0' && penaltyStrength === 0, 'Penalty strength is visible in bugs mode and defaults to zero');
  assert(shown.every(model => bugScore(model) >= 0 && bugPenalty(model) === 0 && bugScore(model) === bugCredit(model)), 'Default ratings are unpenalized difficulty credit');
  assert(get('detail').textContent.includes('Difficulty credit') && get('detail').textContent.includes('Miss penalty'), 'Details explain the rating deduction');
  assert(get('bug-weights').querySelector('tr').cells.length === 4, 'The method table includes field fix rates, weights, and miss penalties');
  assert(get('chart').textContent.includes('Difficulty-weighted bug-fix rating') && !get('chart').textContent.includes('exponential'), 'Bug rating axis is linear');
  const probe = models.find(model => model.id === 'sol-6-2-medium'), plantedCost = costPerBug(probe), unchangedRating = bugScore(probe);
  assert(!get('include-extras').closest('.option').hidden && !get('include-extras').checked, 'Extras toggle is visible in bugs mode and off by default');
  assert(Math.abs(plantedCost - probe.bugHunt.cost_usd / effectiveMultiplier(probe) / probe.bugHunt.fixed) < 1e-15 && get('chart').textContent.includes('planted bug fixed'), 'Default cost counts planted fixes only');
  get('include-extras').click();
  assert(Math.abs(costPerBug(probe) - probe.bugHunt.cost_usd / effectiveMultiplier(probe) / (probe.bugHunt.fixed + probe.bugHunt.extras)) < 1e-15 && bugScore(probe) === unchangedRating, 'Counting extras changes cost only');
  assert(!get('chart').textContent.includes('planted bug fixed') && get('detail').textContent.includes('counted in cost'), 'Labels follow the extras toggle');
  get('include-extras').click();
  assert(costPerBug(probe) === plantedCost, 'Clearing the extras toggle restores planted-only cost');
  assert(document.documentElement.scrollWidth <= innerWidth, 'Bug controls fit the viewport');
  change('penalty','1','input');
  const basePenalty = bugPenalty(probe), baseCost = costPerBug(probe);
  assert(shown.some(model => bugScore(model) < 0), 'No floor includes negative ratings');
  assert([...get('floor').options].some(option => Number(option.value) < 0 && Number.isFinite(Number(option.value))), 'Negative rating floors are available');
  const allBugIds = shown.map(model => model.id).sort().join(',');
  const penalizedRating = bugScore(probe);
  change('floor','0');
  assertRows(bugModels.filter(model => bugScore(model) >= 0), 'A zero floor explicitly excludes negative ratings');
  change('floor','-Infinity');
  assert(shown.map(model => model.id).sort().join(',') === allBugIds, 'No floor restores negative configurations');
  change('search','haiku','input');
  assert(bugScore(probe) === penalizedRating, 'Filters leave calibration and deductions unchanged');
  change('search','','input');
  const penaltyBug = Object.keys(calibration().missWeights).find(id => calibration().missWeights[id] > 0);
  for(const strength of [0,.5,4]){
    change('penalty',String(strength),'input');
    assert(bugPenalty(probe) === strength * basePenalty && bugScore(probe) === bugCredit(probe) - strength * basePenalty, 'Input scales only the missed-bug deduction: ' + strength);
    assert(costPerBug(probe) === baseCost, 'Penalty strength leaves cost per fix unchanged');
    assert(frontier.map(model => model.id).join(',') === pareto(shown,'bugs').map(model => model.id).join(','), 'Frontier updates with penalty strength');
    if(strength === 0) assert(shown.every(model => bugScore(model) === bugCredit(model)), 'Zero strength restores credit-only ratings');
    assert(get('bug-weights').rows[Number(penaltyBug) - 1].cells[3].textContent === (strength * calibration().missWeights[penaltyBug]).toFixed(2), 'Per-bug miss deductions update with the input');
  }
  const lastValidScore = bugScore(probe);
  for(const invalid of ['', '-1', '1e308']){
    change('penalty',invalid,'input');
    assert(!get('penalty-error').hidden && get('penalty').getAttribute('aria-invalid') === 'true', 'Invalid penalty has accessible feedback: ' + invalid);
    assert(bugScore(probe) === lastValidScore, 'Invalid input retains the last valid rating');
  }
  change('penalty','50','input');
  const maxPenalizedRating = Math.max(...bugModels.map(bugScore));
  change('penalty','0','input');
  const highFloor = bugFloorSteps().find(step => step > maxPenalizedRating)?.toString();
  assert(highFloor, 'An unpenalized floor exceeds the penalized rating range');
  change('floor',highFloor);
  change('penalty','50','input');
  assert(get('floor').value === highFloor && shown.length === 0, 'Changing strength preserves a selected floor outside the new range');
  mode('tasks');
  assert(get('penalty').closest('.option').hidden && get('include-extras').closest('.option').hidden && penaltyStrength === 50, 'Tasks mode hides bug controls and remembers their settings');
  mode('bugs');
  assert(get('penalty').value === '50' && get('floor').value === highFloor, 'Returning to bugs preserves strength and floor');
  change('floor','-Infinity');
  change('penalty','1000000','input');
  assertRows(bugModels, 'Large strengths preserve all rated configurations under no floor');
  assert(get('floor').options.length <= 22 && !/NaN|Infinity/.test(get('chart').innerHTML), 'Large strengths keep floor options bounded and chart coordinates finite');
  get('include-extras').click();
  get('reset').click();
  assert(get('penalty').value === '0' && penaltyStrength === 0 && !get('include-extras').checked && !get('penalty').hasAttribute('aria-invalid') && get('penalty-error').hidden, 'Reset restores the penalty and extras defaults and clears validation');
  mode('bugs');
  assert(!get('budget').closest('label').hidden, 'Tier budget remains available in bug mode');
  assert(document.querySelector('[data-metric="bugs"]').getAttribute('aria-pressed') === 'true', 'Mode switch exposes selection');
  change('search','claude,chatgpt','input');
  assert([...get('rows').querySelectorAll('.model-button')].every(button => /Claude|GPT/.test(button.textContent)), 'Combined subscription filter');
  change('search', 'no-such-configuration', 'input');
  assert(rowCount() === 0 && get('export').disabled, 'Empty results disable export');
  assert(get('detail').textContent.includes('No matching models'), 'Empty result guidance');
  get('reset').click();
  assertRows(defaultTasks, 'Reset restores default task configurations');
  assert(get('metric').value === 'tasks' && document.querySelector('[data-metric="tasks"]').getAttribute('aria-pressed') === 'true' && get('budget').value === 'best' && budget === 'best', 'Reset restores the default tab and Best cost defaults');
  change('search','GPT-5.6 Sol','input');
  assert(rowCount() === 0, 'Configurations without published v5 scores are omitted entirely');
  get('reset').click();
  change('search','GPT-6.1 Terra','input');
  const terraTasks = taskModels.filter(model => model.model === 'GPT-6.1 Terra');
  const terraBugs = bugModels.filter(model => model.model === 'GPT-6.1 Terra');
  assertRows(terraTasks.filter(model => model.engineeringVolume >= 48), 'Terra default view follows the configured floor');
  change('floor','0');
  assertRows(terraTasks, 'All Terra reasoning configurations appear with no floor');
  assert(document.querySelectorAll('.chart-point').length === terraTasks.length, 'Each matching Terra configuration has a chart point');
  document.querySelector('[data-sort="reasoning"]').click();
  assert([...get('rows').querySelectorAll('.model-button')].map(button => button.dataset.id).join(',') === 'terra-low,terra-medium,terra-high,terra-xhigh,terra-max', 'Terra reasoning sort starts with Low');
  assert(document.querySelector('.effort-line title').textContent.includes('Low to Max'), 'Terra effort line covers Low through Max');
  get('rows').querySelector('[data-id="terra-low"]').click();
  assert(get('detail').textContent.includes('Low reasoning') && get('detail').textContent.includes('Community Plus estimate 6.85×'), 'Terra configuration and subscription assumptions are visible');
  const terraTaskEstimate = estimate(shown[0]);
  get('early-resets').click();
  assert(Math.abs(estimate(shown[0]) / terraTaskEstimate - 7 / 3) < 1e-12, 'Terra participates in the ChatGPT reset scenario');
  mode('bugs');
  assertRows(terraBugs, 'All matching Terra bug efforts produce rows');
  assert(document.querySelectorAll('.chart-point').length === terraBugs.length && !get('export').disabled, 'Terra bug results produce chart points and enable export');
  for(const [id,count] of [['terra-low',4],['terra-medium',6]]){
    get('rows').querySelector('[data-id="' + id + '"]').click();
    assert(get('detail').textContent.includes('(' + count + ' in every run)'), 'New Terra reliable coverage: ' + id);
  }
  get('rows').querySelector('[data-id="terra-max"]').click();
  assert(get('detail').textContent.includes('40.7 / 105') && get('detail').textContent.includes('(25 in every run)') && get('detail').textContent.includes('long-context'), 'Terra Max shows its every-run fixes and cost caveat');
  get('reset').click();
  get('reset').click();
  change('search','muse standard','input');
  assertRows(museTasks.filter(model => model.engineeringVolume >= 48), 'Muse task rows respect the default floor');
  change('floor','0');
  assertRows(museTasks, 'Subscription search includes all matching task configurations');
  get('rows').querySelector('[data-id="muse-ember-1-1-standard-max"]').click();
  assert(get('detail').textContent.includes('Muse Standard') && get('detail').textContent.includes('Power Usage'), 'Muse subscription and plan are explicit');
  mode('bugs');
  assertRows(museBugs, 'Muse bug search includes all matching configurations');
  for(const id of ['muse-wonder-standard-high','muse-ember-standard-max','muse-ember-standard-xhigh']) assert(!get('rows').querySelector('[data-id="' + id + '"]'), 'Missing bug evidence is omitted: ' + id);
  get('reset').click();
  mode('bugs');
  change('search','luna','input');
  get('rows').querySelector('[data-id="luna-low"]').click();
  assert(get('detail').textContent.includes('3 runs') && !get('rows').querySelector('[data-id="luna-low"] .caveat'), 'Luna uses its 8 December repeated-run mean');
  change('search','haiku','input');
  get('rows').querySelector('[data-id="haiku-low"]').click();
  assert(get('detail').textContent.includes('11 / 105 planted bugs fixed per run (11 in every run)') && get('detail').textContent.includes('1 run') && get('detail').textContent.includes('repeatability unverified'), 'Any complete single run is included with a repeatability warning');
  assert(get('rows').querySelector('[data-id="haiku-low"] .caveat').textContent === 'single run', 'Single-run table label is visible');
  assert(get('metric-context').textContent.includes('Single-run results are included'), 'Single-run policy is visible above the plot');
  get('reset').click();
  mode('bugs');
  const effortsFor = model => shown.filter(other => other.model === model.model && other.provider === model.provider);
  const multiEffort = shown.find(model => effortsFor(model).length > 1);
  assert(multiEffort, 'Test data includes a model with multiple reasoning levels');
  selectModel(multiEffort.id);
  const visibleEffortLines = [...document.querySelectorAll('.effort-line:not(.hidden-line)')];
  assert(visibleEffortLines.length > 0, 'Multiple reasoning levels show an effort line');
  assert(visibleEffortLines.every(line => line.dataset.model === multiEffort.model && line.dataset.provider === multiEffort.provider), 'Selected effort lines stay within the selected model and subscription');
  get('reset').click();
  change('floor','0');
  for(const subscription of ['ChatGPT','X Subscription','Muse Standard','Muse Contributor','Antigravity','Claude','Kiro']){
    change('search',subscription,'input');
    const expected = models.filter(model => model.provider === subscription && metricValue(model,'tasks') !== null).map(model => model.id).sort().join(',');
    assert(shown.map(model => model.id).sort().join(',') === expected, 'Subscription names are searchable: ' + subscription);
  }
  change('search','chatgpt,muse standard','input');
  assert(shown.some(model => model.provider === 'ChatGPT') && shown.some(model => model.provider === 'Muse Standard') && shown.every(model => ['ChatGPT','Muse Standard'].includes(model.provider)), 'Multiple subscription terms use OR');
  mode('bugs');
  assert(get('search').value === 'chatgpt,muse standard' && shown.every(model => ['ChatGPT','Muse Standard'].includes(model.provider)), 'Subscription text persists across modes');
  get('reset').click();
  change('search','chatgpt','input');
  const subscriptionMatches = shown.map(model => model.id);
  const globalMatches = pareto(models.filter(model => metricValue(model,'tasks') !== null)).filter(model => model.engineeringVolume >= 48).map(model => model.id);
  change('search','chatgpt,pareto','input');
  assert(shown.map(model => model.id).sort().join(',') === [...new Set([...subscriptionMatches,...globalMatches])].sort().join(','), 'Subscription terms combine with the global Pareto frontier using OR');
  change('floor','0');
  change('search','muse standard','input');
  assert(shown.length > 0 && shown.every(model => model.provider === 'Muse Standard'), 'Removing pareto leaves only the subscription text matches');
  change('search','muse standard,haiku','input');
  assert(shown.length > 0 && shown.every(model => model.provider === 'Muse Standard' || model.model.includes('Haiku')), 'Subscription and model terms share the text filter');
  get('reset').click();
  assertRows(defaultTasks, 'Reset clears all subscription filtering');
  assert(get('search').value === '', 'Reset clears the search input');
  const point = document.querySelector('.chart-point');
  assert(point, 'Default task results include a keyboard-selectable point');
  point.focus();
  assert(document.activeElement === point && point.getAttribute('aria-pressed') === 'true', 'Keyboard selection preserves focus');
  assert(document.querySelector('#rows .selected button').dataset.id === point.dataset.id, 'Chart and table selection agree');
  const label = point.querySelector('.chart-label').getBBox();
  assert(label.x >= geometry().left && label.x + label.width <= geometry().right, 'Selected chart label stays in bounds');
  assert(point.querySelector('.point-hit').getBoundingClientRect().width >= 23.9, 'Chart targets are at least 24 CSS pixels');
  const axis = document.querySelector('.chart-axis');
  assert(parseFloat(getComputedStyle(axis).fontSize) * get('chart').getBoundingClientRect().width / 1000 >= 11.9, 'Chart type remains at least 12 CSS pixels');
  get('reset').click();
  assert(get('intelligence-basis').value === 'engineering' && get('floor').value === '48', 'Reset uses Engineering Intelligence and its configured default floor');
  change('intelligence-basis','intelligence');
  assert(get('floor').value === '45', 'General retains its independent default floor');
  const probeBasis = models.find(model => model.id === 'sol-6-2-medium');
  const generalTasks = metricValue(probeBasis,'tasks'), generalCost = metricValue(probeBasis,'bugs'), generalRating = bugScore(probeBasis);
  change('floor','50');
  change('intelligence-basis','engineering');
  assert(get('floor').value === '48', 'Engineering starts at its independent default floor');
  assertRows(taskModels.filter(model => model.engineeringVolume >= 48), 'Engineering filters use the active score');
  assert(get('chart').textContent.includes('Engineering'), 'Chart identifies Engineering Intelligence');
  assert([...get('rows').querySelectorAll('tr')].every(row => Number(row.cells[4].textContent) === models.find(model => model.id === row.querySelector('.model-button').dataset.id).engineeringVolume), 'Table score column uses Engineering Intelligence');
  assert([...document.querySelectorAll('.chart-point')].every(point => point.getAttribute('aria-label').includes('engineering intelligence')), 'Chart accessible names identify the active task basis');
  assert(get('detail').textContent.includes('AA General Intelligence') && get('detail').textContent.includes('AA Engineering Intelligence') && get('detail').textContent.includes('v5.1'), 'Configuration details preserve both scores and AA version');
  document.querySelector('[data-sort="intelligence"]').click();
  assert(shown.every((model,index) => index === 0 || shown[index-1].engineeringVolume >= model.engineeringVolume), 'Intelligence sort follows Engineering scores');
  assert(document.querySelector('[data-sort="intelligence"]').parentElement.getAttribute('aria-sort') === 'descending', 'Engineering sort direction is accessible');
  document.querySelector('[data-sort="intelligence"]').click();
  assert(shown.every((model,index) => index === 0 || shown[index-1].engineeringVolume <= model.engineeringVolume), 'Engineering intelligence sort reverses');

  assert(metricValue(probeBasis,'tasks') === generalTasks && metricValue(probeBasis,'bugs') === generalCost, 'Changing intelligence basis leaves task throughput and cost unchanged');
  assert(bugScore(probeBasis) === generalRating, 'Bug ratings do not depend on the intelligence basis');
  change('floor','55');
  change('intelligence-basis','intelligence');
  assert(get('floor').value === '50', 'General task floor is restored');
  mode('bugs');
  assertRows(bugModels, 'General bugs preserve all rated configurations');
  assert(get('floor').value === '-Infinity', 'General bugs have a separate remembered floor');
  change('floor','20');
  change('intelligence-basis','engineering');
  assertRows(bugModels, 'Engineering bugs preserve all rated configurations');
  assert(get('floor').value === '-Infinity', 'Engineering bugs start with no floor');
  assert(shown.filter(model => bugScore(model) < 0).length === bugModels.filter(model => bugScore(model) < 0).length, 'Engineering preserves all negative ratings');
  const engineeringScore = bugScore(probeBasis);
  change('search','haiku','input');
  assert(bugScore(probeBasis) === engineeringScore && calibration().evidenceSets === 167, 'Calibration uses the full dataset despite search');
  change('search','','input');
  change('floor','10');
  mode('tasks');
  assert(get('floor').value === '55', 'Engineering task floor survives mode changes');
  mode('bugs');
  assert(get('floor').value === '10', 'Engineering bug floor survives mode changes');
  change('intelligence-basis','intelligence');
  assert(get('floor').value === '20', 'General bug floor survives basis changes');
  change('intelligence-basis','engineering');
  change('floor','-Infinity');
  get('early-resets').click();
  assert(Math.abs(metricValue(probeBasis,'tasks') / generalTasks - 7/3) < 1e-12 && bugScore(probeBasis) === engineeringScore, 'Engineering early resets alter cost and throughput, preserving ratings');
  get('reset').click();
  assertRows(defaultTasks, 'Reset restores default Engineering task configurations');
  assert(get('intelligence-basis').value === 'engineering' && get('floor').value === '48' && !get('early-resets').checked && get('penalty').value === '0', 'Reset clears basis, all floor memories, reset scenario, and penalty');
  const urls = [], downloads = [];
  const createURL = URL.createObjectURL, revokeURL = URL.revokeObjectURL, click = HTMLAnchorElement.prototype.click;
  try {
    URL.createObjectURL = blob => { urls.push(blob); return 'blob:design-check'; };
    URL.revokeObjectURL = () => {};
    HTMLAnchorElement.prototype.click = function () { downloads.push(this.download); };
    get('export').click();
    mode('bugs');
    change('intelligence-basis','engineering');
    change('penalty','3','input');
    get('export').click();
    assert(urls.length === 2 && urls.every(blob => blob.size > 1000), 'Both CSV exports have content');
    assert(downloads[0].includes('tasks-per-dollar-budget-best') && downloads[1].includes('bug-cost'), 'Mode-specific export filenames include Best');
    const csv = (await urls[1].text()).split('\r\n').map(line => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map(match => match[1].replaceAll('""','"')));
    const column = name => csv[0].indexOf(name);
    assert(['Bug-fix rating','Difficulty credit','Miss penalty','Calibration evidence sets','Extras counted in cost','Fixes counted in cost','Bug rating method','Penalty strength','Engineering Index','Intelligence basis','AA index version','AA General Intelligence exact','AA Engineering Intelligence exact','AA task cost exact (USD)','Task price factor','Task benchmark cost used (USD)','Monthly cost range','Cost range ceiling (USD)','Selected multiplier tier','Tier monthly price (USD)'].every(name => column(name) >= 0), 'Bug CSV includes rating components and calibration');
    for(const row of csv.slice(1)){
      const model = shown.find(model => model.model === row[0] && model.reasoning === row[1] && model.provider === row[3]);
      assert(row.length === csv[0].length && model, 'CSV columns and configuration identity agree');
      assert(row[column('Monthly cost range')] === get('budget').selectedOptions[0].textContent && row[column('Cost range ceiling (USD)')] === '' && row[column('Selected multiplier tier')] === tierLabel(model), 'Best CSV records its label and selected tier with an empty ceiling');
      assert(Number(row[column('Bug-fix rating')]) === bugScore(model), 'CSV retains full signed rating precision');
      assert(Number(row[column('Difficulty credit')]) === bugCredit(model) && Number(row[column('Miss penalty')]) === bugPenalty(model), 'CSV rating components agree with calculations');
      assert(Number(row[column('General Intelligence')]) === model.intelligence && Number(row[column('Engineering Index')]) === model.engineering && row[column('Intelligence basis')] === 'Engineering Intelligence' && row[column('AA index version')] === '5.1', 'CSV records both scores and active basis');
      assert(Number(row[column('Calibration evidence sets')]) === 167 && row[column('Extras counted in cost')] === 'No' && Number(row[column('Fixes counted in cost')]) === model.bugHunt.fixed, 'CSV records calibration and the planted-only cost basis');
      assert(Number(row[column('AA General Intelligence exact')]) === model.aaIntelligenceExact && Number(row[column('AA Engineering Intelligence exact')]) === model.aaEngineeringExact && Number(row[column('Task benchmark cost used (USD)')]) === model.benchmarkCost, 'CSV preserves raw AA provenance and converted task cost');
      assert(Number(row[column('Penalty strength')]) === 3, 'CSV records the selected nondefault penalty strength');
    }
    assert(csv.slice(1).some(row => Number(row[column('Bug-fix rating')]) < 0), 'CSV preserves negative ratings');
    change('budget','100');
    get('export').click();
    const rangeCsv = (await urls[2].text()).split('\r\n').map(line => [...line.matchAll(/"((?:[^"]|"")*)"/g)].map(match => match[1].replaceAll('""','"')));
    assert(rangeCsv.slice(1).length === shown.length && shown.every(model => knownRangeMatch(model,100)), 'Range CSV exports exactly the matching configurations');
    for(const row of rangeCsv.slice(1)){
      const model = shown.find(model => model.model === row[0] && model.reasoning === row[1] && model.provider === row[3]);
      assert(model && row[column('Cost range ceiling (USD)')] === '100' && Number(row[column('Tier monthly price (USD)')]) === selectedTier(model).price && row[column('Selected multiplier tier')] === tierLabel(model), 'Range CSV records ceiling and eligible tier');
    }
  } finally {
    URL.createObjectURL = createURL;
    URL.revokeObjectURL = revokeURL;
    HTMLAnchorElement.prototype.click = click;
  }
  get('reset').click();
  // Plan ratings: whole models that touch the frontier, every effort level, weighted areas under each plan's curve.
  // Recomputed here by brute force: sample the score axis and take the best value reachable at or above each score.
  const bruteRatings = metric => {
    const touching = new Set(frontier.map(model => model.model)), pool = eligible.filter(model => touching.has(model.model)), plans = [];
    const worthAt = (model,tier) => {const m = multiplierForTier(model,tier);return metric === 'bugs' ? 1 / (model.bugHunt.cost_usd * (model.bugHunt.price_factor ?? 1) / m / model.bugHunt.fixed) : Math.round(m / model.benchmarkCost * 10) / 10;};
    for(const [provider,tiers] of Object.entries(subscriptionTiers)) for(const tier of tiers){
      const configs = pool.filter(model => model.provider === provider && (!tier.reasoning || tier.reasoning.includes(model.reasoning)) && !tier.excludedModels?.includes(model.model));
      if(configs.length) plans.push({name:provider + ' ' + tier.name,price:tier.price,points:configs.map(model => ({score:rating(model,metric),worth:Math.log(worthAt(model,tier))}))});
    }
    const all = plans.flatMap(plan => plan.points), sLo = Math.min(...all.map(p => p.score)), sHi = Math.max(...all.map(p => p.score)), lLo = Math.min(...all.map(p => p.worth)), lHi = Math.max(...all.map(p => p.worth));
    const steps = 20000;
    return plans.map(plan => {
      const sums = {throughput:0,intelligence:0,overall:0};
      for(let i = 0; i < steps; i++){
        const s = (i + .5) / steps, reach = plan.points.filter(p => (p.score - sLo) / (sHi - sLo) >= s - 1e-12).map(p => (p.worth - lLo) / (lHi - lLo));
        const f = reach.length ? Math.max(...reach) : 0;
        sums.overall += f / steps;sums.throughput += f * (2 - 2 * s) / steps;sums.intelligence += f * 2 * s / steps;
      }
      return {...plan,...sums};
    });
  };
  // Plans sharing a name (ChatGPT Pro $100 and Pro $200) are told apart by the price on the card.
  const cardPlans = () => [...get('picks').querySelectorAll('.pick')].map(card => card.querySelector('.pick-name').textContent + ' ' + card.querySelector('.pick-price').textContent);
  for(const metric of ['tasks','bugs']){
    mode(metric);
    const brute = bruteRatings(metric), app = planRatings();
    for(const plan of app){
      const match = brute.find(item => item.name === plan.provider + ' ' + plan.tier.name);
      assert(match && ['throughput','intelligence','overall'].every(lens => Math.abs(match[lens] - plan[lens]) < 2e-3), 'Plan rating matches brute-force integration: ' + metric + ' ' + match?.name);
      assert(plan.configs.every(model => frontier.some(point => point.model === model.model)), 'Plans count only models that touch the frontier: ' + metric);
    }
    const ids = app.map(plan => plan.provider + ' ' + plan.tier.name);
    const wholeModels = app.every(plan => plan.configs.every(model => eligible.filter(other => other.model === model.model && other.provider === plan.provider && !plan.tier.excludedModels?.includes(other.model)).every(other => plan.configs.includes(other))));
    assert(wholeModels, 'A touching model brings all of its filtered effort levels: ' + metric);
    const leader = lens => app.reduce((a,b) => b[lens] > a[lens] + 1e-12 ? b : a);
    const shownNames = cardPlans();
    assert(shownNames.length === Math.min(3,app.length) && new Set(shownNames).size === shownNames.length, 'Cards show distinct plans: ' + metric);
    for(const lens of ['throughput','intelligence','overall']){
      const name = planName(leader(lens).provider,leader(lens).tier).replace(' $' + leader(lens).tier.price,'');
      const card = [...get('picks').querySelectorAll('.pick')].find(item => item.querySelector('.pick-name').textContent === name && item.querySelector('.pick-price').textContent === '$' + leader(lens).tier.price + '/mo');
      assert(card && card.classList.contains('pick-' + lens), 'The ' + lens + ' leader is labelled on its card: ' + metric);
    }
    assert(ids.length > 0, 'Plans are rated: ' + metric);
  }
  mode('tasks');
  assert(get('picks-title').textContent.includes('Engineering score ≥48'), 'Picks name the capability they assume');
  change('floor','60');
  assert(planRatings().every(plan => plan.configs.every(model => model.engineeringVolume >= 60)), 'Raising the minimum score rates plans on qualifying settings only');
  const showPlan = get('picks').querySelector('[data-plan-provider]');
  const cardName = showPlan.closest('.pick').querySelector('.pick-name').textContent;
  showPlan.click();
  assert(shown.length > 0 && shown.every(model => planName(model.provider,selectedTier(model)).replace(' $' + selectedTier(model).price,'') === cardName), 'Show only this plan filters to that exact plan');
  assert(document.activeElement === get('filter-note') && get('filter-note').textContent.includes('Only ' + cardName) && !get('scope-chart').hidden && get('scope-chart').textContent.includes(cardName), 'Show only this plan names the active plan and keeps focus in view');
  get('reset').click();
  change('search','chatgpt pro $500','input');
  assert([...get('picks').querySelectorAll('.pick')].every(card => card.querySelector('.pick-price').textContent === '$500/mo'), 'An exact plan search rates only that plan');
  assert(get('picks').querySelector('.pick-kind').textContent === 'Only plan shown' && get('picks-hint').textContent.includes('Compared across 1 eligible plan'), 'A single qualifying plan is labelled without a rank');
  get('reset').click();
  change('budget','500');
  change('search','chatgpt pro','input');
  const appliedPlans = [...new Set(shown.map(planText))];
  assert(appliedPlans.length === 1 && get('filter-note').textContent.includes('Plan: ' + appliedPlans[0]), 'The status line names the plan the results actually use');
  // Every card action, in every price range, metric and common search: no exceptions, and never an empty view.
  const pageErrors = [], recordError = event => pageErrors.push(event.message);
  addEventListener('error',recordError);
  try {
    for(const metric of ['tasks','bugs']) for(const range of ['best','5','30','100']) for(const query of ['','pro','pareto']){
      const setup = () => {get('reset').click();mode(metric);change('budget',range);change('floor',metric === 'bugs' ? '-Infinity' : '0');if(query) change('search',query,'input');};
      setup();
      const targets = [...get('picks').querySelectorAll('[data-plan-provider], .pick-line')].filter(button => !button.matches('.pick-line') || button.querySelector('.pick-scope')).map(button => button.matches('.pick-line') ? '.pick-line[data-pick="' + button.dataset.pick + '"][data-tier="' + button.dataset.tier + '"]' : '[data-plan-provider="' + button.dataset.planProvider + '"][data-plan-tier="' + button.dataset.planTier + '"]');
      for(const selector of targets){
        setup();
        const button = get('picks').querySelector(selector), id = button.dataset.pick;
        button.click();
        const where = metric + ' ' + range + ' "' + query + '" ' + selector;
        assert(!pageErrors.length, 'Card actions never throw: ' + where + ' — ' + pageErrors[0]);
        assert(shown.length > 0 && (!id || shown.some(model => model.id === id)), 'Card actions never empty the view or hide their setting: ' + where);
        assert(get('filter-note').textContent.startsWith('Showing ' + shown.length + ' of'), 'The status line matches the results after a card action: ' + where);
      }
    }
  } finally { removeEventListener('error',recordError); }
  get('reset').click();
  planFilter = {provider:'Antigravity',name:'Pro'};render();
  assert(get('provider-legend').textContent === 'Antigravity', 'The legend lists only subscriptions on the chart');
  get('reset').click();
  get('search').focus();
  change('search','chxatgpt','input');
  get('search').value = 'chaxatgpt';get('search').setSelectionRange(3,3);get('search').dispatchEvent(new Event('input'));
  assert(get('search').selectionStart === 3 && get('search').selectionEnd === 3, 'Recovery simulations keep the caret where the visitor is typing');
  get('reset').click();
  planFilter = {provider:'ChatGPT',name:'Pro $100'};render();
  change('search','gpt-6.2 sol','input');
  assert(get('filter-note').querySelector('[data-widen="plan"]')?.textContent === 'Remove plan pin' && get('scope-chart').querySelector('[data-widen="plan"]'), 'A pinned plan always keeps its undo');
  get('reset').click();
  change('search','GPT-6.2 Sol · Medium','input');
  assert(shown.length > 0 && shown.every(model => model.model === 'GPT-6.2 Sol' && model.reasoning === 'Medium'), 'Pasted model labels with a middle dot match');
  get('reset').click();change('floor','0');
  change('search','antigravity plus, antigravity pro','input');
  document.querySelector('[data-sort="provider"]').click();
  const planOrder = shown.map(planText).filter((plan,index,list) => index === 0 || plan !== list[index - 1]);
  assert(new Set(planOrder).size === planOrder.length && planOrder.length > 1, 'Sorting by plan groups each plan together');
  // "Show only this plan" appears only when pinning changes the rows or the plans they are valued on.
  const resultSignature = () => shown.map(model => model.id + '@' + selectedTier(model)?.name).sort().join('|');
  for(const query of ['','chatgpt plus','chatgpt pro','pro']){
    get('reset').click();if(query) change('search',query,'input');
    for(const selector of [...get('picks').querySelectorAll('[data-plan-provider]')].map(button => '[data-plan-provider="' + button.dataset.planProvider + '"][data-plan-tier="' + button.dataset.planTier + '"]')){
      get('reset').click();if(query) change('search',query,'input');
      const before = resultSignature();
      get('picks').querySelector(selector).click();
      assert(resultSignature() !== before, 'Show only this plan always changes what is shown: "' + query + '" ' + selector);
    }
  }
  get('reset').click();
  change('search','chatgpt plus','input');
  assert(![...get('picks').querySelectorAll('[data-plan-provider]')].some(button => button.dataset.planTier === 'Plus'), 'No pin button when the results already show only that plan');
  // Astra and Sol now select different Pro tiers.
  change('search','chatgpt pro','input');
  assert(cardPlans().includes('ChatGPT Pro $100/mo') && cardPlans().includes('ChatGPT Pro $200/mo') && selectedTier(models.find(model => model.id === 'astra-6-3-max'))?.price === 100 && selectedTier(models.find(model => model.id === 'sol-6-2-medium'))?.price === 200 && selectedTier(models.find(model => model.id === 'terra-max'))?.price === 200, 'ChatGPT Pro picks $100 for Astra and $200 for Sol and Terra');
  get('reset').click();
  // Astra has the same per-dollar value on every Pro tier.
  change('search','GPT-6.3 Astra','input');
  const astraCard = get('picks').querySelector('.pick');
  assert(cardPlans()[0] === 'ChatGPT Pro $100/mo' && cardPlans().length === 2 && astraCard.textContent.includes('Pro $200') && astraCard.textContent.includes('Pro $500'), 'Astra groups both pricier Pro tiers with Pro $100');
  change('search','GPT-6.2 Sol','input');
  const solCard = [...get('picks').querySelectorAll('.pick')].find(card => card.querySelector('.pick-name').textContent === 'ChatGPT Pro');
  assert(solCard && solCard.querySelector('.pick-price').textContent === '$200/mo' && solCard.textContent.includes('Same value on Pro $500'), 'Grouped equivalent tiers are named on the card');
  get('reset').click();
  change('floor','0');
  change('search','muse standard power','input');
  assert(get('picks').querySelector('.pick-kind').textContent === 'Only plan shown' && get('picks').textContent.includes('Same value on Maximum'), 'A named plan names its equivalent tier');
  get('reset').click();
  mode('bugs');
  document.querySelector('[data-sort="model"]').click();
  document.querySelector('[data-sort="tasks20"]').click();
  assert(sortDirection === 1 && shown.every((model,index) => index === 0 || metricValue(shown[index - 1],'bugs') <= metricValue(model,'bugs')), 'Switching to the bug cost column sorts cheapest first');
  // Every recovery button the status line offers must bring results back; stated counts must match what appears.
  const scenarios = {
    'pareto + pinned Antigravity Pro':() => {change('search','pareto','input');planFilter = {provider:'Antigravity',name:'Pro'};render();},
    'pinned Ultra 20x + Best tradeoffs only':() => {get('frontier-only').click();planFilter = {provider:'Antigravity',name:'Ultra 20x (interpolated)'};render();},
    'pinned Claude Pro + claude fable':() => {planFilter = {provider:'Claude',name:'Pro'};render();change('search','claude fable','input');},
    'haiku at $8–$15':() => {change('budget','15');change('search','haiku','input');},
    'chatgpt plus at $99–$100':() => {change('budget','100');change('search','chatgpt plus','input');},
    'floor 65 at $19–$30':() => {change('budget','30');change('floor','65');},
    'zzz':() => change('search','zzz','input'),
    'chatgpt plus at $19–$30':() => {change('budget','30');change('search','chatgpt plus','input');},
    'pinned Antigravity Plus + Engineering ≥65 + zzz':() => {planFilter = {provider:'Antigravity',name:'Plus (interpolated)'};render();change('floor','65');change('search','zzz','input');},
    'pinned Claude Max + Best tradeoffs only':() => {get('frontier-only').click();planFilter = {provider:'Claude',name:'Max $100'};render();},
    'High effort only + Engineering ≥65':() => {change('effort-max','High');change('effort-min','High');change('floor','65');}
  };
  for(const [name,setup] of Object.entries(scenarios)){
    get('reset').click();setup();
    const keys = [...get('filter-note').querySelectorAll('[data-widen]')].map(button => button.dataset.widen);
    assert(keys.length > 0 || shown.length > 0, 'An empty view always offers a way out: ' + name);
    for(const key of keys){
      get('reset').click();setup();
      const signature = () => shown.map(model => model.id + '@' + selectedTier(model)?.name).sort().join('|');
      const before = new Set(shown.map(model => model.id)), beforeSignature = signature(), wasEmpty = !shown.length, part = get('filter-note').querySelector('[data-widen="' + key + '"]').closest('.note-part').textContent;
      get('filter-note').querySelector('[data-widen="' + key + '"]').click();
      const gained = shown.filter(model => !before.has(model.id)).length;
      if(key === 'plan') assert(planFilter === null, 'Remove plan pin always removes the pin: ' + name);
      else assert(signature() !== beforeSignature && (!wasEmpty || shown.length > 0), 'Recovery button changes the results, and fills an empty view: ' + name + ' → ' + key);
      const more = part.match(/(\d+) (more|hidden)/), totalAfter = part.match(/(\d+) results/);
      if(more) assert(Number(more[1]) === gained, 'Recovery count matches what appears: ' + name + ' → ' + key + ' (' + more[1] + ' vs ' + gained + ')');
      if(totalAfter) assert(Number(totalAfter[1]) === shown.length, 'Recovery total matches what appears: ' + name + ' → ' + key);
    }
  }
  get('reset').click();
  // ChatGPT Pro fills every card at any price, all from frontier models, so test the disclosure in the $19-$30 band.
  change('budget','30');
  change('floor','0');
  get('frontier-only').click();
  const hiddenByTradeoffs = [...get('picks').querySelectorAll('.pick-line')].find(line => !shown.some(model => model.id === line.dataset.pick));
  assert(hiddenByTradeoffs && hiddenByTradeoffs.querySelector('.pick-scope')?.textContent.includes('urns off Best tradeoffs only'), 'A card line discloses that opening it turns off Best tradeoffs only');
  get('reset').click();
  change('search','pareto','input');
  planFilter = {provider:'Antigravity',name:'Pro'};render();
  assert(shown.length > 0 && shown.every(model => model.provider === 'Antigravity' && selectedTier(model).name === 'Pro'), 'Pareto finds the best tradeoffs within a pinned plan');
  get('reset').click();
  change('search','antigravity plus (interpolated) · $4.99/mo','input');
  assert(shown.length > 0 && shown.every(model => selectedTier(model).name === 'Plus (interpolated)'), 'A pasted display name with qualifiers finds its plan');
  get('reset').click();
  assert(get('picks').querySelector('.pick-label').textContent === 'Most tasks / $1 among rated models', 'Card value lines say which models they cover');
  change('search','pareto','input');
  const scopedLines = [...get('picks').querySelectorAll('.pick-line')].filter(line => line.querySelector('.pick-scope'));
  assert(scopedLines.length > 0, 'Pareto cards include lines that pin another plan');
  for(const line of scopedLines){
    const id = line.dataset.pick;
    get('reset').click();change('search','pareto','input');
    get('picks').querySelector('.pick-line[data-pick="' + id + '"][data-tier="' + line.dataset.tier + '"]').click();
    assert(shown.some(model => model.id === id) && selected === id && !get('detail').textContent.includes('No matching models'), 'A card line keeps its setting visible after pinning, even with pareto: ' + id);
  }
  get('reset').click();
  planFilter = {provider:'Claude',name:'Pro'};render();
  change('search','claude fable','input');
  assert(rowCount() === 0 && get('filter-note').querySelector('[data-widen="plan"]')?.textContent === 'Remove plan pin' && !get('filter-note').querySelector('[data-widen="all"]'), 'When unpinning restores matches, recovery leads with Search all plans');
  get('filter-note').querySelector('[data-widen="plan"]').click();
  assert(shown.length > 0 && shown.every(model => model.model.includes('Fable')), 'Search all plans restores the blocked matches');
  get('reset').click();
  // Ultra 20x is already the best tier for every Gemini model, so broadening it changes nothing.
  change('search','antigravity ultra 20x,fable','input');
  assert(!get('filter-note').querySelector('[data-widen="broaden"]') && get('filter-note').textContent.includes('Plan'), 'A typed plan whose broadening changes nothing names the plan without a no-op button');
  change('search','chatgpt pro $200,fable','input');
  assert(get('filter-note').querySelector('[data-widen="broaden"]'), 'Broadening Pro $200 selects the cheaper tied Astra tier');
  change('search','chatgpt pro $100,fable','input');
  get('filter-note').querySelector('[data-widen="broaden"]').click();
  assert(get('search').value === 'chatgpt, fable' && shown.some(model => model.model.includes('Fable')) && shown.some(model => model.provider === 'ChatGPT' && selectedTier(model).name !== 'Pro $100'), 'Show all plans broadens a typed plan to its provider and keeps other terms');
  get('reset').click();
  change('search','zzz','input');
  assert(get('picks-hint').hidden && get('picks').textContent.includes('Nothing matches'), 'No ratings summary when no plan qualifies');
  get('reset').click();
  change('search','claude $20','input');
  assert(shown.length > 0 && shown.every(model => selectedTier(model).price === 20) && [...get('picks').querySelectorAll('.pick-price')].every(price => price.textContent === '$20/mo'), 'An explicit price matches exactly, not as a prefix of $200');
  for(const query of ['claude pro,fable','chatgpt plus,haiku','antigravity pro,claude']){
    get('reset').click();change('floor','0');
    change('search',query,'input');
    const resultPlans = new Set(shown.map(planText));
    const namedPlans = planRatings().filter(plan => subscriptionTiers[plan.provider].some(tier => tierNamed(plan.provider,tier)));
    assert(namedPlans.length > 0 && namedPlans.every(plan => plan.configs.every(model => selectedTier(model) === plan.tier && resultPlans.has(planText(model)))), 'Cards rate each setting of a named provider on the plan the results use: ' + query);
  }
  get('reset').click();
  planFilter = {provider:'Antigravity',name:'Pro'};render();
  change('search','chatgpt','input');
  assert(rowCount() === 0 && get('filter-note').textContent.includes('more on other plans') && get('filter-note').querySelector('[data-widen="plan"]').textContent === 'Remove plan pin', 'A pin that blocks matches offers to search all plans');
  get('filter-note').querySelector('[data-widen="plan"]').click();
  assert(planFilter === null && shown.length > 0 && shown.every(model => model.provider === 'ChatGPT'), 'Search all plans keeps the search and drops the pin');
  get('reset').click();
  mode('bugs');
  assert([...get('picks').querySelectorAll('.pick-line')].every(line => (selectedTier(models.find(model => model.id === line.dataset.pick)).name !== line.dataset.tier) === !!line.querySelector('.pick-scope')), 'Card lines disclose when opening them narrows the comparison to one plan');
  get('reset').click();
  planFilter = {provider:'Claude',name:'Max $100'};render();
  rows.querySelector('.model-button').click();
  get('rows').querySelector('.row-detail [data-widen="plan"]').click();
  const focusedRow = document.activeElement.getBoundingClientRect();
  assert(document.activeElement.classList.contains('model-button') && focusedRow.top >= 0 && focusedRow.bottom <= innerHeight, 'Undo from a row keeps the focused row on screen');
  get('reset').click();
  change('budget','100');
  change('search','chatgpt pro $200,chatgpt','input');
  assert(shown.length > 0 && get('picks').querySelectorAll('.pick').length > 0 && [...get('picks').querySelectorAll('.pick-price')].every(price => price.textContent === '$100/mo'), 'Cards use the same in-range plan as the results');
  get('reset').click();
  planFilter = {provider:'ChatGPT',name:'Pro $100'};render();
  change('search','claude pro $20','input');
  const widenButton = key => get('filter-note').querySelector('[data-widen="' + key + '"]');
  assert(rowCount() === 0 && widenButton('plan')?.textContent === 'Remove plan pin' && !widenButton('range-30'), 'A conflicting plan search leads with dropping the pin, which alone restores results');
  widenButton('plan').click();
  assert(planFilter === null && shown.length > 0 && shown.every(model => model.provider === 'Claude' && selectedTier(model).price === 20), 'Search all plans clears the conflicting pin and finds the named plan');
  get('reset').click();
  change('budget','100');
  planFilter = {provider:'ChatGPT',name:'Pro $100'};render();
  change('search','claude pro $20','input');
  assert(widenButton('range-30'), 'When unpinning alone is not enough, the named plan’s price is offered');
  widenButton('range-30').click();
  assert(planFilter === null && shown.length > 0 && shown.every(model => model.provider === 'Claude' && selectedTier(model).price === 20), 'Applying the suggested price clears a conflicting plan pin');
  get('reset').click();
  mode('bugs');
  assert(get('picks').querySelectorAll('.pick-line[aria-pressed="true"]').length <= 1, 'Only one card line is active, matching setting and plan');
  get('reset').click();
  for(const query of ['claude pro 20','claude pro $20/mo','claude pro · $20/mo']){
    change('search',query,'input');
    assert(shown.length > 0 && shown.every(model => model.provider === 'Claude' && selectedTier(model).price === 20), 'Pasted plan labels and bare prices are recognised: ' + query);
  }
  get('reset').click();
  get('picks').querySelector('[data-plan-provider]').click();
  get('scope-chart').querySelector('[data-widen="plan"]').click();
  assert(get('chart').contains(document.activeElement), 'Undoing scope beside the chart keeps focus in the chart');
  get('reset').click();
  change('search','claude pro $20','input');
  assert(shown.length > 0 && shown.every(model => model.provider === 'Claude' && selectedTier(model).price === 20), 'Displayed plan names with prices are searchable');
  get('reset').click();
  change('floor','0');
  for(const button of [...get('picks').querySelectorAll('[data-plan-provider]')]){
    const provider = button.dataset.planProvider, tierName = button.dataset.planTier;
    get('reset').click();change('floor','0');
    get('picks').querySelector('[data-plan-provider="' + provider + '"][data-plan-tier="' + tierName + '"]').click();
    assert(shown.every(model => model.provider === provider && selectedTier(model).name === tierName) && [...get('picks').querySelectorAll('.pick')].length === 1, 'Show only this plan leaves one plan everywhere: ' + provider + ' ' + tierName);
    get('scope-chart').querySelector('[data-widen="plan"]').click();
    assert(get('scope-chart').hidden && shown.some(model => model.provider !== provider), 'Show all plans beside the chart undoes the plan scope');
  }
  get('reset').click();
  mode('bugs');
  const crossTier = [...get('picks').querySelectorAll('.pick-line')].find(line => selectedTier(models.find(model => model.id === line.dataset.pick)).name !== line.dataset.tier);
  assert(crossTier, 'Bug cards include a setting valued on a different tier from its best plan');
  const crossValue = crossTier.querySelector('.pick-value').textContent;
  crossTier.click();
  assert(selected === crossTier.dataset.pick && selectedTier(models.find(model => model.id === selected)).name === crossTier.dataset.tier && crossValue.startsWith(get('detail').querySelector('.detail-value').textContent), 'A card line opens its setting on that card’s plan');
  get('reset').click();
  change('budget','30');
  change('floor','0');
  get('frontier-only').click();
  const hiddenLine = [...get('picks').querySelectorAll('.pick-line')].find(line => !shown.some(model => model.id === line.dataset.pick));
  assert(hiddenLine, 'Best tradeoffs only hides a setting a card still lists');
  hiddenLine.click();
  assert(!get('frontier-only').checked && selected === hiddenLine.dataset.pick && get('chart').querySelector('[tabindex="0"]'), 'A card line reveals a hidden setting instead of showing no details');
  get('reset').click();
  mode('bugs');
  change('search','grok','input');
  assert(get('picks').textContent.includes('≥ $') && get('picks').textContent.includes('lower-bound'), 'Cards keep lower-bound bug costs marked');
  get('reset').click();
  const widen = key =>get('filter-note').querySelector('[data-widen="' + key + '"]');
  change('floor','0');
  for(const [query,provider,tier,price] of [['chatgpt pro $500','ChatGPT','Pro $500',500],['antigravity ultra 5x','Antigravity','Ultra 5x',99.99],['muse standard power','Muse Standard','Power Usage',50]]){
    change('search',query,'input');
    assert(shown.length > 0 && shown.every(model => model.provider === provider && selectedTier(model).name === tier && selectedTier(model).price === price), 'Searching a plan name values matches on that exact plan: ' + query);
  }
  get('reset').click();
  change('budget','100');
  change('search','chatgpt plus','input');
  assert(rowCount() === 0 && widen('range-30'), 'A plan name outside the price setting offers its price range');
  widen('range-30').click();
  assert(get('budget').value === '30' && shown.length > 0 && shown.every(model => model.provider === 'ChatGPT' && selectedTier(model).name === 'Plus'), 'Plan-name search finds the plan at its price');
  get('reset').click();
  change('budget','15');
  change('search','haiku','input');
  assert(rowCount() === 0 && widen('all'), 'Matches blocked by price and score offer one combined fix');
  widen('all').click();
  assert(get('budget').value === 'best' && get('floor').value === '0' && shown.length > 0 && shown.every(model => model.model.includes('Haiku')), 'Combined fix keeps the search and widens price and score');
  change('search','zzz','input');
  assert(widen('search'), 'A search with no matches anywhere offers to clear it');
  widen('search').click();
  assert(get('search').value === '' && shown.length > 0, 'Clear search restores results');
  get('reset').click();
  // Effort range: both ends filter, the range never inverts, and the status line offers the way back.
  assert(get('filter-bar').hidden, 'The status row stays hidden when the visible controls explain the view');
  change('search','zzz','input');
  assert(!get('filter-bar').hidden, 'The status row appears when nothing matches');
  get('reset').click();
  change('effort-max','High');change('effort-min','Medium');
  assert(!get('filter-bar').hidden, 'The status row appears when a filter inside More options hides results');
  assert(shown.length > 0 && shown.every(model => ['Medium','High'].includes(model.reasoning)) && widen('effort'), 'Effort range keeps only efforts inside it and offers Show all efforts');
  assert(planRatings().every(plan => plan.configs.every(model => ['Medium','High'].includes(model.reasoning))), 'Cards rate plans only at efforts inside the range');
  change('effort-min','XHigh');
  assert(get('effort-max').value === 'XHigh' && shown.every(model => model.reasoning === 'XHigh') && get('effort-legend').parentElement.hidden, 'Raising the lower end past the upper one moves both; one effort hides the effort-line legend');
  change('effort-max','Low');
  assert(get('effort-min').value === 'Low' && shown.every(model => model.reasoning === 'Low'), 'Lowering the upper end past the lower one moves both');
  widen('effort').click();
  assert(get('effort-min').value === 'Low' && get('effort-max').value === 'Max', 'Show all efforts restores the full range');
  change('effort-min','High');get('reset').click();
  assert(get('effort-min').value === 'Low' && get('effort-max').value === 'Max', 'Reset restores the full effort range');
  // Verdicts: each price band names the plan the Overall card names at that price, and selects that price.
  for(const metric of ['tasks','bugs']){
    mode(metric);
    const verdicts = [...get('verdicts').querySelectorAll('[data-band]')].map(button => [button.dataset.band,button.disabled ? null : button.title]);
    assert(verdicts.length === 6, 'One verdict per price band: ' + metric);
    for(const [band,title] of verdicts){
      change('budget',band);
      const overall = get('picks').querySelector('.pick.pick-overall');
      if(title) assert(overall && title.startsWith(overall.querySelector('.pick-name').textContent.trim()), 'Verdict matches the Overall card: ' + metric + ' ' + band + ' (' + title + ')');
      else assert(!overall, 'An empty band has no Overall card: ' + metric + ' ' + band);
    }
    get('reset').click();
  }
  get('verdicts').querySelector('[data-band="30"]').click();
  assert(get('budget').value === '30' && budget === 30 && get('verdicts').querySelector('[data-band="30"]').getAttribute('aria-pressed') === 'true', 'A verdict selects its price');
  get('verdicts').querySelector('[data-band="30"]').click();
  assert(get('budget').value === 'best' && budget === 'best', 'Clicking the selected verdict returns to any price');
  get('reset').click();
  // Drain Illusion: scatter (default) + slopegraph toggle, provider colors preserved, all tier bands, 40h/7d gauges and CSV fields.
  mode('drain');
  assert(get('metric').value === 'drain' && document.querySelector('[data-metric="drain"]').getAttribute('aria-pressed') === 'true' && get('budget').value === 'best', 'Drain Illusion tab selects and keeps the shared price');
  assert(!get('drain-view-field').hidden && get('task-scale-field').hidden && get('drain-view').value === 'scatter', 'Scatter is the default view inside Drain Illusion and task scale hides');
  assertRows(defaultTasks, 'Drain Illusion keeps the default Engineering configurations');
  assert(shown.every(model => estimate(model) === drainPlan(model).drainHours && rating(model,'drain') === drainPlan(model).quotaTasks && drainPlan(model).tier === selectedTier(model)), 'Drain values plot hours until empty against weekly quota tasks on the selected tier');
  assert(shown.every((model,index) => index === 0 || estimate(shown[index - 1]) >= estimate(model)), 'Drain tab sorts by drain time descending');
  assert(frontier.length && frontier.every(point => !shown.some(other => dominates(other,point,'drain'))), 'Drain frontier is undominated');
  assert(!get('sort-minutes').hidden && !get('sort-weekly').hidden && !get('sort-stops').hidden && get('sort-fixed').hidden && get('task-sort-label').textContent.includes('Drain time'), 'Drain columns and label show');
  assert(document.querySelector('[data-metric="drain"]').textContent === 'Drain Illusion' && get('explorer-title').textContent === 'Drain Illusion' && get('metric-intro').textContent.includes('fast-draining'), 'Tab copy matches Drain Illusion');
  assert(['Rank shift','Speed','40h workweek','7d nonstop'].every(text => get('detail').textContent.includes(text)) && get('chart').querySelector('title').textContent.includes('Weekly quota tasks'), 'Drain detail gauges, rank shift, and chart title');
  assert(get('chart').querySelector('.point-dot').getAttribute('fill') === colors[shown.find(m => m.id === get('chart').querySelector('.chart-point').dataset.id).provider], 'Scatter preserves existing provider colors');
  // Every subscription tier band renders cleanly with finite SVG coordinates, with $199-$200 separated from $500.
  assert(get('verdicts').querySelectorAll('[data-band]').length === 7, 'Drain Illusion separates $199-$200 and $500 into 7 price bands');
  for(const band of ['5','15','30','60','100','200','500','best']){
    change('budget',band);
    assert(!/NaN|Infinity/.test(get('chart').innerHTML), 'Finite scatter coordinates in tier band ' + band);
  }
  change('budget','200');
  assert(shown.every(model => selectedTier(model).price <= 200 && selectedTier(model).price >= 199), '$199-$200 band excludes $500 plans');
  change('budget','500');
  assert(shown.length > 0 && shown.every(model => selectedTier(model).price === 500), '$500 band shows only $500 plans');
  change('budget','best');
  // Secondary slopegraph view preserves provider colors and interactive selection without overflow.
  change('drain-view','slope');
  assert(get('drain-view').value === 'slope' && get('chart').querySelectorAll('.slope-row').length === shown.length, 'Slopegraph renders one row per visible configuration');
  const firstSlope = get('chart').querySelector('.slope-row');
  assert(firstSlope.querySelector('.slope-line').getAttribute('stroke') === colors[models.find(m => m.id === firstSlope.dataset.id).provider], 'Slopegraph preserves provider colors');
  firstSlope.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  assert(selected === firstSlope.dataset.id && firstSlope.getAttribute('aria-pressed') === 'true', 'Clicking a slopegraph row selects that configuration');
  assert(document.documentElement.scrollWidth <= innerWidth, 'No horizontal overflow on slopegraph');
  change('drain-view','scatter');
  get('sort-minutes').querySelector('button').click();
  assert(sortKey === 'minutes' && shown.every((model,index) => index === 0 || taskSeconds(shown[index - 1]) >= taskSeconds(model)), 'Minutes per task sorts');
  {
    const blobs = [], names = [], createURL = URL.createObjectURL, revokeURL = URL.revokeObjectURL, click = HTMLAnchorElement.prototype.click;
    try {
      URL.createObjectURL = blob => { blobs.push(blob); return 'blob:drain-check'; };
      URL.revokeObjectURL = () => {};
      HTMLAnchorElement.prototype.click = function () { names.push(this.download); };
      get('export').click();
    } finally { URL.createObjectURL = createURL; URL.revokeObjectURL = revokeURL; HTMLAnchorElement.prototype.click = click; }
    const header = (await blobs[0].text()).split('\r\n')[0];
    assert(names[0].includes('drain-illusion-budget-best') && ['Hours until weekly quota empties (1 thread)','Weekly quota tasks','Weekly allowance (API USD)','Drain rank (perception)','Weekly work rank (reality)','Rank shift (drain to work)','Minutes per task','AA output speed (tokens/s)'].every(name => header.includes('"' + name + '"')), 'Drain CSV export names its fields');
  }
  change('budget','200');
  mode('tasks');
  assert(get('drain-view-field').hidden && get('sort-minutes').hidden && sortKey === 'tasks20' && get('budget').value === '500' && get('verdicts').querySelectorAll('[data-band]').length === 6, 'Leaving Drain Illusion from $199-$200 maps back to $199-$500 and restores 6 price bands');
  change('budget','best');
  get('reset').click();
  document.querySelector('[data-open-method]').click();
  assert(get('method').open, 'Method shortcut opens disclosure');
  get('method').open = false;
  document.querySelector('a[href="#gpt-6-3-launch"]').click();
  const astraTable = get('gpt-6-3-launch').parentElement.querySelector('table');
  assert(get('method').open && astraTable.tBodies[0].rows.length === 5, 'Launch shortcut shows all five Astra 6.3 benchmark efforts');
  get('method').open = false;
  get('reset').click();
  document.activeElement.blur();
  window.scrollTo(0, 0);
  assert(document.documentElement.scrollWidth <= innerWidth, 'No page-level horizontal overflow');
  console.log('Browser checks passed: modes, combined filters, empty states, spend validation, reset, keyboard selection, label bounds, CSV exports, method disclosure, and responsive width.');
})();
