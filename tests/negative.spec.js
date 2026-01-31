const { test, expect } = require('@playwright/test');

async function runTest(page, testInfo, input, expectedOutput) {
  console.log(`\n🔴 Running: ${testInfo.title}`);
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

test.describe('Tamil Transliteration Negative Tests', () => {

  test('Neg_Fun_0001: currency', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'oru USD da perumathi indaiku Rs.311.65 varai koodi irukku', 'ஒரு USD ட பெறுமதி இண்டைக்கு Rs.311.65 வரை கூடி இருக்கு');
  });

  test('Neg_Fun_0002: date', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'varuhinra gnayiru 01/02/2026 anru oru nihalvu olungu seiyappattu irukirathu', 'வருகின்ற ஞாயிறு 01/02/2026 அன்று ஒரு நிகழ்வு ஒழுங்கு செய்யப்பட்டு இருக்கிறது');
  });

  test('Neg_Fun_0003: common-english', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'avar sonna words la oru depth irunthathu', 'அவர் சொன்ன words ல ஒரு depth இருந்தது');
  });

  test('Neg_Fun_0004: time', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'vidiya 7:00 AM la irunthu, pinneram 3:00 PM varaikkum pallikkooda thevaikkaaha antha veethi oru vazhip paathai aakka pattirukku', 'விடிய 7:00 AM ல இருந்து, பின்னேரம் 3:00 PM வரைக்கும் பள்ளிக்கூட தேவைக்காக அந்த வீதி ஒரு வழிப் பாதை ஆக்க பட்டிருக்குது');
  });

  test('Neg_Fun_0005: units', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'engada veetila irunthu kittathatta 12 km thoorathila antha idam irukku', 'எங்கட வீட்டில இருந்து கிட்டத்தட்ட 12 km தூரத்தில அந்த இடம் இருக்கு');
  });

  test('Neg_Fun_0006: technical-term', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'Zoom la padikkirathu oru sila pillayalukku piriyosanamaa irunthaalum, oru sila pillayalukku athu kastamaa thaan irunthathu', 'Zoom ல படிக்கிறது ஒரு சில பிள்ளையளுக்கு பிரியோசனமா இருந்தாலும், ஒரு சில பிள்ளையளுக்கு அது கஷ்டமா தான் இருந்தது');
  });

  test('Neg_Fun_0007: abbreviation', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'anga pakkathila oru idamum ATM machine illaathathaala kaasu edukirathukku bank varaikkum poha vendi', 'அங்க பக்கத்தில ஒரு இடமும் ATM machine இல்லாததால காசு எடுக்கிறதுக்கு bank வரைக்கும் போக வேண்டி இருந்தது');
  });

  test('Neg_Fun_0008: place', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'indaiku vidumurai naal endathaala park la ore sanamaa irunthathu', 'இண்டைக்கு விடுமுறை நாள் இண்டதால park ல ஒரே சனமா இருந்தது');
  });

  test('Neg_Fun_0009: brand-term', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'ippa koncha kaalamaa HONDA vaahanangalukkaana irakkumathi vari koodeetru', 'இப்ப கொஞ்ச காலமா HONDA வாகனங்களுக்கான இறக்குமதி வரி கூடிற்று');
  });

  test('Neg_Fun_0010: short-form', async ({ page }, testInfo) => {
    await runTest(page, testInfo, 'neatru msg paakaathathaala indayaan meeting ku ennaala kalanthu kolla mudiyela', 'நேற்று msg பாக்காததால இண்டையான் meeting கு என்னால கலந்து கொள்ள முடியேல');
  });

});
