(()=>{'use strict';
  const data=JSON.parse(document.getElementById('news-locales').textContent);
  const normalize=value=>{try{const {language,script,region}=new Intl.Locale(String(value||'en').replaceAll('_','-'));return language==='zh'?(script?script==='Hant':['TW','HK','MO'].includes(region))?'zh-hant':'zh-hans':language}catch(_){return 'en'}};
  const params=new URLSearchParams(location.search);
  const page=document.documentElement.dataset.newsPageLanguage||'';
  let saved='';try{saved=sessionStorage.getItem('nice_home_news_language')||''}catch(_){}
  let manual=params.get('lang')||params.get('ui')||page||saved;
  const select=document.createElement('select');select.setAttribute('aria-label','News language');
  for(const [value,label] of Object.entries({'zh-hans':'简体中文','zh-hant':'繁體中文',ja:'日本語',en:'English'})){const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option)}
  const first=document.querySelector('[data-news-slug]');
  if(!first)return;
  const control=document.createElement('div');control.style.cssText='max-width:1080px;margin:16px auto;padding:0 20px';control.append(select);
  const container=first.closest('aside,section')||first;container.before(control);
  const heading={en:['Travel updates','News and destination updates.','More →'],ja:['旅行のお知らせ','旅行・目的地・サービスの最新情報。','もっと見る →'],'zh-hans':['日本旅行资讯','旅行资讯、目的地动态与服务消息。','更多 →'],'zh-hant':['日本旅行資訊','旅行資訊、目的地動態與服務消息。','更多 →']};
  function render(){
    const wanted=normalize(manual||(navigator.languages||[])[0]||navigator.language||'en');
    select.value=['zh-hans','zh-hant','ja','en'].includes(wanted)?wanted:'en';
    for(const link of document.querySelectorAll('[data-news-slug]')){
      const entry=data[link.dataset.newsSlug];
      const available=code=>entry?.[code]?.title&&entry?.[code]?.description&&entry?.[code]?.url;
      const actual=available(wanted)?wanted:available('en')?'en':null;
      const wrapper=link.closest('li,aside')||link;
      wrapper.hidden=!actual;
      if(!actual)continue;
      const value=entry[actual];link.href=value.url;link.lang=actual;
      const title=link.querySelector('h2,h3');if(title)title.textContent=value.title;else link.textContent=value.title;
      const description=link.querySelector('p');if(description)description.textContent=value.description;
    }
    const ui=heading[select.value];
    const band=document.querySelector('.news-band');
    if(band){const h=band.querySelector('h2'),p=band.querySelector('.news-sub'),more=band.querySelector('.more');if(h)h.textContent=ui[0];if(p)p.textContent=ui[1];if(more){more.textContent=ui[2];more.href='https://nice.okinawa/'+select.value+'/news/'}}
  }
  select.addEventListener('change',()=>{manual=select.value;try{sessionStorage.setItem('nice_home_news_language',manual)}catch(_){}render()});render();
})();
