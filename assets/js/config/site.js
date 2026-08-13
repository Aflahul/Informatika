export const SITE = Object.freeze({
  name: 'Ruang Belajar Informatika',
  shortName: 'RBI',
  description: 'Media belajar mandiri Informatika kelas X PPLG/RPL.',
  author: 'Aflahul Mukmin, S.Kom.',
  profileUrl: 'https://aflahul.vercel.app/',
});

export const NAV_ITEMS = Object.freeze([
  Object.freeze({ id: 'home', path: '', label: 'Beranda' }),
  Object.freeze({ id: 'materials', path: 'materi/', label: 'Materi' }),
  Object.freeze({ id: 'about', path: 'about/', label: 'Tentang' }),
]);
