try {
  if (!localStorage.getItem('hg-first-visit')) {
    const query = new URLSearchParams(location.search);
    const data = {};
    for (const key of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid']) {
      if (query.has(key)) data[key] = query.get(key).slice(0,200);
    }
    localStorage.setItem('hg-first-visit',JSON.stringify(data));
  }
} catch {}
