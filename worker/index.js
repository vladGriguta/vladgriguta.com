// Sends www.vladgriguta.com to vladgriguta.com, so Google sees one site instead of two.
// Everything else is served straight from the static build in ./dist.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.vladgriguta.com') {
      url.hostname = 'vladgriguta.com';
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
