const { test, expect } = require('@playwright/test');

async function runTest(page, testInfo, input, expectedOutput) {
  console.log(`\n🔵 Running: ${testInfo.title}`);
  console.log(`   Input: "${input}"`);
  console.log(`   Expected: "${expectedOutput}"`);
  
  await page.goto('https://tamil.changathi.com');

  const inputBox = page.locator('textarea, input[type="text"]').first();
  
  await inputBox.clear();

  for (const char of input) {
    await inputBox.pressSequentially(char, { delay: 75 });
  }

  await inputBox.press('Space');

  let outputText = '';
  const maxRetries = 8;
  const retryDelay = 800;

  for (let i = 0; i < maxRetries; i++) {
    await page.waitForTimeout(retryDelay);
    outputText = await inputBox.inputValue();
    
    if (outputText.includes(expectedOutput)) {
      break;
    }
  }

  await testInfo.attach('Input', { body: input, contentType: 'text/plain' });
  await testInfo.attach('Output', { body: outputText, contentType: 'text/plain' });
  await testInfo.attach('Expected', { body: expectedOutput, contentType: 'text/plain' });

  const passed = outputText.includes(expectedOutput);
  console.log(`   Output: "${outputText}"`);
  console.log(`   Result: ${passed ? '✅ PASSED' : '❌ FAILED'}`);
  
  expect(outputText).toContain(expectedOutput);
}

test.describe('Tamil Transliteration Tests', () => {

  test('Pos_Fun_0001:  simple', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'naan velai seiyiran', 'நான் வேலை செய்யிறன்');
  });

  test('Pos_Fun_0002: compound', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'naan kadaikkup ponaan, aanaa avarai kaanela', 'நான் கடைக்குப் போனான், ஆனா அவரை காணேல');
  });

  test('Pos_Fun_0003: complex', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'ava indaiku varela, eanendaa avavukku pareetchai', 'அவ இண்டைக்கு வரேல, ஏனெண்டா அவவுக்கு பரீட்சை');
  });

  test('Pos_Fun_0004: greeting', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'Vanakkam! naangal nalla suham. veetila ellaarum suhamaa irukinamo?', 'வணக்கம்! நாங்கள் நல்ல சுகம். வீட்டில எல்லாரும் சுகமா இருக்கினமோ?');
  });

  test('Pos_Fun_0005: joined-words', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'GnanameVaalkkayinValikaati', 'ஞானமேவாழ்க்கையின்வழிகாட்டி');
  });

  test('Pos_Fun_0006: interrogative', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'ean pallikoodathukku varela?', 'ஏன் பள்ளிக்கூடத்துக்கு வரேல?');
  });

  test('Pos_Fun_0007: repeated-word', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'achamillai achamillai achamenpa thillaye; uchimeethu vaanidinthu veazhukindra pothilum; achamillai achamillai achamenpa thillaye', 'அச்சமில்லை அச்சமில்லை அச்சமென்ப தில்லையே; உச்சிமீது வானிடிந்து வீழுகின்ற போதிலும்; அச்சமில்லை அச்சமில்லை அச்சமென்ப தில்லையே');
  });

  test('Pos_Fun_0008: imperative', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'mathiyaanam veetukku saapida vaango', 'மத்தியானம் வீட்டுக்கு சாப்பிட வாங்கோ');
  });

  test('Pos_Fun_0009: proper-spacing', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'neram arinthavan nanmai adaivaan', 'நேரம் அறிந்தவன் நன்மை அடைவான்');
  });

  test('Pos_Fun_0010: colloquial', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'KETHIYENDU VELIKITTU VAANGO', 'கெதியெண்டு வெளிக்கிட்டு வாங்கோ');
  });

  test('Pos_Fun_0011: daily-language', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'valakkam pola vidiya elumpi avasara avasaramaa veettu velai ellaathayum mudichu kondu velaikku ponan. valamaiku maaraa andaiku anga niraya velai. ellaathayum seithu mudichu kondu kalaichu poai veetai velikitten. vaara valiyila ennoda sinna vayasila sernthu padichcha palaya nanpiya kandanaan. enakku sariyaana santhosam', 'வழக்கம் போல விடிய எழும்பி அவசர அவசரமா வீட்டு வேலை எல்லாத்தையும் முடிச்சு கொண்டு வேலைக்கு போனான். வழமைக்கு மாறா அண்டைக்கு அங்க நிறைய வேலை. எல்லாத்தையும் செய்து முடிச்சு கொண்டு களைச்சு போய் வீட்டை வெளிக்கிட்டேன். வார வழியில என்னோட சின்ன வயசில சேர்ந்து படிச்ச பழைய நண்பியை கண்டனான். எனக்கு சரியான சந்தோசம்');
  });

  test('Pos_Fun_0012: colloquial', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'naan avara kanakaalamaa kaanela 😞', 'நான் அவரை கனகாலமா காணேல 😞');
  });

  test('Pos_Fun_0013: request', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'thayavu seithu enakku intha uthaviya orukkaa seiya elumo?', 'தயவு செய்து எனக்கு இந்த உதவிய ஒருக்கா செய்ய ஏலுமோ?');
  });

  test('Pos_Fun_0014: negative', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'ellaathayum vilangapadutha ealaa', 'எல்லாத்தையும் விளங்கப்படுத்த ஏலா');
  });

  test('Pos_Fun_0015: interrogative', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'ethina manikku vanthaa ungala santhikkalaam?', 'எத்தின மணிக்கு வந்தா உங்கள சந்திக்கலாம்?');
  });

  test('Pos_Fun_0016: present', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'maanavanin arivu sooriyan pola pirahaasikkinrathu ✨', 'மாணவனின் அறிவு சூரியன் போல பிரகாசிக்கின்றது ✨');
  });

  test('Pos_Fun_0017: future', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'naalaiku vidiya vealaiku pohonum 👨🏻‍💻', 'நாளைக்கு விடிய வேலைக்கு போகோணும் 👨🏻‍💻');
  });

  test('Pos_Fun_0018: negative', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'neethiyizhantha naadu nilaikaathu', 'நீதியிழந்த நாடு நிலைக்காது');
  });

  test('Pos_Fun_0019: past', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'pillayal velila vilayaada poitinam', 'பிள்ளையள் வெளில விளையாட போய்டினம்');
  });

  test('Pos_Fun_0020: punctuation', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'pithru vaakkiyamea theiva vaakku !!!', 'பித்ரு வாக்கியமே தெய்வ வாக்கு !!!');
  });

  test('Pos_Fun_0021: colloquial', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'intha olungaikkaala ponaa ungada veetukku polaamo?', 'இந்த ஒழுங்கைக்கால போனா உங்கட வீட்டுக்கு போலாமோ?');
  });

  test('Pos_Fun_0022: plural', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'naalaiku naangal yaazhpaanam poram, athaala athukkaana aayathangala ipa seithu kondu irukiram, ', 'நாளைக்கு நாங்கள் யாழ்ப்பாணம் போறம், அதால அதுக்கான ஆயத்தங்களை இப்ப செய்து கொண்டு இருக்கிறம்');
  });

  test('Pos_Fun_0023: present', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'vaalaimarathila vaalaipalam pazhuththu irukku', 'வாழைமரத்தில வாழைப்பழம் பழுத்து இருக்கு');
  });

  test('Pos_Fun_0024: positive', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'gnanam ariyaamayei agattrum', 'ஞானம் அறியாமையை அகற்றும்');
  });

});
