describe('Example', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  async function tapWithDelay(element, times, delayMs) {
  for (let i = 0; i < times; i++) {
    await element.tap();
    if (i < times - 1) {
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
}

it('should click on button with delay', async () => {
  const clickCount = 3;
  await tapWithDelay(element(by.text('Click me')), clickCount, 500);
  await expect(element(by.text(`You clicked ${clickCount} times`))).toBeVisible();
});

});
