(() => {
  'use strict';

  if (location.protocol === 'file:') {
    location.replace(new URL('index.html', location.href).href);
    return;
  }

  // Forward the printed card's campaign to the shared homepage.
  const target = new URL('./', location.href);
  target.searchParams.set('from', 'card');
  const params = new URLSearchParams(location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'];
  const token = /^[a-z0-9][a-z0-9_.-]{0,79}$/i;
  let hasCampaign = false;
  for (const key of keys) {
    const value = params.get(key);
    if (value && token.test(value)) {
      target.searchParams.set(key, value);
      hasCampaign = true;
    }
  }
  if (!hasCampaign) {
    target.searchParams.set('utm_source', 'business_card');
    target.searchParams.set('utm_medium', 'qr');
    target.searchParams.set('utm_campaign', 'printed_card');
  }
  location.replace(target.href);
})();
