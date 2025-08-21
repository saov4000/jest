const { somar } = require('../funcoes');

test('soma 2 + 3 deve ser 5', () => {
  expect(somar(1, 3)).toBe(5);
});
