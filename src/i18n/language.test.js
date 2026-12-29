import { getInitialLanguage, resolveLanguage } from './language';

afterEach(() => {
  jest.restoreAllMocks();
  window.localStorage.clear();
});

test.each([
  [['ko-KR', 'en-US'], 'ko'],
  [['en-GB', 'ko-KR'], 'en'],
  [['fr-FR', 'ko-KR', 'en-US'], 'ko'],
  [['ru-RU'], 'ru'],
  [['uz-Latn-UZ'], 'uz'],
  [[' KO_kr '], 'ko'],
  [['ja-JP', 'de-DE'], 'en'],
  [[], 'en'],
])('detects the preferred supported language from %j', (languages, expected) => {
  expect(resolveLanguage(null, languages)).toBe(expected);
});

test('a saved manual choice overrides the browser language', () => {
  expect(resolveLanguage('en', ['ko-KR'])).toBe('en');
});

test('invalid saved values fall back to browser preferences', () => {
  expect(resolveLanguage('invalid', ['ko-KR'])).toBe('ko');
});

test('detects the browser language when storage is blocked', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('Storage is unavailable');
  });
  jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['ko-KR']);
  expect(getInitialLanguage()).toBe('ko');
});

test('uses navigator.language when the preference list is empty', () => {
  jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue([]);
  jest.spyOn(window.navigator, 'language', 'get').mockReturnValue('ko-KR');
  expect(getInitialLanguage()).toBe('ko');
});
