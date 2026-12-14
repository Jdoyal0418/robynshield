// Run from repository root: npx playwright test tests/browser.spec.cjs
const {test,expect}=require('@playwright/test');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
test('complete solo assessment and reload',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);
  await page.getByRole('button',{name:'Get Started',exact:true}).click();
  await page.locator('#outside').selectOption('no');
  await page.getByRole('button',{name:'Begin Assessment',exact:true}).click();
  for(let i=0;i<18;i++){
    await page.locator('button.choice').first().click();
    await page.getByRole('button',{name:i===17?'Review My Answers':'Continue',exact:true}).click();
  }
  await page.getByRole('button',{name:'See My Results',exact:true}).click();
  await expect(page.locator('.score')).toHaveText('100%');
  await page.reload();
  await expect(page.locator('.score')).toHaveText('100%');
  expect(errors).toEqual([]);
});
test('unfinished assessment resumes after reload',async({page})=>{
  await page.goto(url);
  await page.getByRole('button',{name:'Get Started',exact:true}).click();
  await page.locator('#outside').selectOption('no');
  await page.getByRole('button',{name:'Begin Assessment',exact:true}).click();
  await page.locator('button.choice').first().click();
  await page.getByRole('button',{name:'Continue',exact:true}).click();
  await page.reload();
  await expect(page.getByText(/Question 2 of 18/)).toBeVisible();
});
for(const width of [320,375,768,1440]){
  test('welcome layout at '+width+'px',async({page})=>{
    await page.setViewportSize({width,height:850});
    await page.goto(url);
    await expect(page.getByRole('heading',{name:'Personalized Cybersecurity Assessment'})).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.getByRole('button',{name:/Switch to dark mode/i}).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  });
}
