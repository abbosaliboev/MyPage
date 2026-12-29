import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { LanguageProvider, useLanguage } from './LanguageContext';

function LanguageProbe() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <>
      <output data-testid="language">{language}</output>
      <span>{t.nav.home}</span>
      <button onClick={() => setLanguage('ko')}>한국어</button>
      <button onClick={() => setLanguage('invalid')}>Invalid</button>
    </>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['en-US']);
});

afterEach(() => {
  cleanup();
  jest.restoreAllMocks();
  window.localStorage.clear();
  document.documentElement.lang = 'en';
});

test('detects Korean on first visit and updates the document language', () => {
  jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['ko-KR']);
  render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
  expect(screen.getByText('홈')).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('ko');
  expect(window.localStorage.getItem('lang')).toBeNull();
});

test('remembers a manual choice on the next visit', () => {
  const view = render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
  fireEvent.click(screen.getByRole('button', { name: '한국어' }));
  expect(document.documentElement.lang).toBe('ko');
  expect(window.localStorage.getItem('lang')).toBe('ko');
  view.unmount();
  render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
  expect(screen.getByText('홈')).toBeInTheDocument();
});

test('language switching works when browser storage is blocked', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('Storage is unavailable');
  });
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage is unavailable');
  });
  render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
  fireEvent.click(screen.getByRole('button', { name: '한국어' }));
  expect(screen.getByText('홈')).toBeInTheDocument();
});

test('ignores unsupported language changes', () => {
  render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
  fireEvent.click(screen.getByRole('button', { name: 'Invalid' }));
  expect(screen.getByTestId('language')).toHaveTextContent('en');
  expect(screen.getByText('Home')).toBeInTheDocument();
});
