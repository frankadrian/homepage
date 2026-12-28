{{- $avatar := resources.Get (.Site.Params.avatar | default "images/avatar.png") -}}
{{- $customStyle := resources.Get (.Site.Params.customStyle | default "styles/custom.scss") | resources.ToCSS | resources.Minify | resources.Fingerprint -}}
var cacheName = 'hugo-nuo-v6';
var filesToCache = [
  './',
  '404.html',
  'favicon.ico',
  'manifest.json',
  'icons/icon-16x16.png',
  'icons/icon-32x32.png',
  'icons/icon-128x128.png',
  'icons/icon-144x144.png',
  'icons/icon-152x152.png',
  'icons/icon-192x192.png',
  'icons/icon-256x256.png',
  'icons/icon-512x512.png',
  '{{ $avatar.RelPermalink }}',
  'images/grey-prism.svg',
  'styles/main-rendered.min.css',
{{ with .Site.Params.customStyle }}'{{ $customStyle.RelPermalink }}',{{ end }}
  'scripts/index.min.js',

{{ with .Site.Params.fontAwesome }}
  // FontAwesome
  'https://use.fontawesome.com/releases/v5.7.2/css/all.css',
{{ else }}
  // Iconfont
  'https://at.alicdn.com/t/font_174169_qmgvd10zwbf.woff',
{{ end }}
  // smooth-scroll
  'https://cdn.jsdelivr.net/npm/smooth-scroll@15.0.0/dist/smooth-scroll.min.js',

  // medium-zoom
  'https://cdn.jsdelivr.net/npm/medium-zoom@1.0.2/dist/medium-zoom.min.js',

  // Video.js
  'https://cdn.jsdelivr.net/npm/video.js@7.3.0/dist/video-js.min.css',
  'https://cdn.jsdelivr.net/npm/video.js@7.3.0/dist/video.min.js',

  // MathJax
  'https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.5/MathJax.js?config=TeX-AMS-MML_HTMLorMML',
  'https://cdnjs.cloudflare.com/ajax/libs/mathjax/2.7.5/config/TeX-AMS-MML_HTMLorMML.js?V=2.7.5',
];

// Cache the application assets
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(filesToCache)));
});

// network first
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const isOwnFile = new URL(request.url).origin === self.location.origin;

  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.status === 404 && request.mode === 'navigate') {
          return caches.match('404.html').then(page => page || response);
        }
        if (isOwnFile && response.status === 200) {
          const copy = response.clone();
          event.waitUntil(caches.open(cacheName).then(cache => cache.put(request, copy)));
        }
        return response;
      })
      .catch(() => caches.match(request).then(cached => cached || Response.error())),
  );
});

// cache-first
// If you want to use cache first, you should change cacheName manually

// self.addEventListener('fetch', event => {
//   event.respondWith(
//     caches
//       .match(event.request)
//       .then(response => {
//         if (response) return response;
//         return fetch(event.request);
//       })
//       .then(response => {
//         if (response.status === 404) return caches.match('404.html');
//         return caches.open(cacheName).then(cache => {
//           cache.put(event.request.url, response.clone());
//           return response;
//         });
//       })
//       .catch(error => console.log('Error, ', error)),
//   );
// });

// Delete outdated caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [cacheName];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
});
