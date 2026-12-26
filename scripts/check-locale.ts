import assert from 'node:assert/strict';
import { barePath, localePath, routeLocale } from '../src/lib/locale';
import { pageAlternates } from '../src/lib/seo';
import { withSlugs } from '../src/lib/slug';

const visit = (path: string, more: { chosen?: string; country?: string; inside?: boolean } = {}) =>
  routeLocale({ path, chosen: more.chosen, country: more.country ?? null, inside: more.inside ?? false });

assert.deepEqual(['/', '/id', '/en', '/en/about', '/id/about', '/entah'].map(barePath), ['/', '/', '/', '/about', '/about', '/entah']);
assert.deepEqual([localePath('id', '/about'), localePath('en', '/'), localePath('en', '/about')], ['/about', '/en', '/en/about']);

// Indonesia and crawlers get Indonesian at the root address.
assert.deepEqual(visit('/'), { rewrite: '/id' });
assert.deepEqual(visit('/about', { country: 'ID' }), { rewrite: '/id/about' });
// Abroad means English, unless the visitor chose Indonesian. The choice also works at home.
assert.deepEqual(visit('/', { country: 'US' }), { redirect: '/en', permanent: false });
assert.deepEqual(visit('/about', { country: 'SG', chosen: 'id' }), { rewrite: '/id/about' });
assert.deepEqual(visit('/about', { country: 'ID', chosen: 'en' }), { redirect: '/en/about', permanent: false });
assert.deepEqual(visit('/about', { country: 'US', chosen: 'xx' }), { redirect: '/en/about', permanent: false });
// The ID link works before the page's JavaScript is ready and in a new tab, when no cookie is written.
assert.deepEqual(visit('/about', { country: 'US', chosen: 'en', inside: true }), { rewrite: '/id/about' });
// Nobody is moved off an English address, and /id is never an address of its own.
assert.equal(visit('/en', { country: 'ID', chosen: 'id' }), null);
assert.deepEqual(visit('/id/about', { country: 'US' }), { redirect: '/about', permanent: true });

// Google ignores a hreflang pair unless both pages list both addresses.
const [id, en] = [pageAlternates('id', '/about'), pageAlternates('en', '/about')];
assert.deepEqual(id.languages, en.languages);
assert.deepEqual([id.canonical, en.canonical], [id.languages.id, en.languages.en]);
assert.equal(pageAlternates('id', '/').canonical, 'https://wwconstruction.id');

// Every project has its own address, also when two share a title or a title has no latin letters.
assert.deepEqual(
  withSlugs([{ title: 'HOME OFFICE' }, { title: ' Home  Office ' }, { title: '建築' }]).map((project) => project.slug),
  ['home-office', 'home-office-2', 'proyek'],
);

console.log('Locale routing and project addresses OK');
