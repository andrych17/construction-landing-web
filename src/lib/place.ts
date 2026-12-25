/** What the page is measured by. Both languages have the same marks, in the same order. */
const MARKS = 'section, article, h1, h2, h3, footer';

/**
 * For the click on the other language: remembers which part of the page is on screen, so the other page opens there.
 * A number of pixels would not do, because the two languages differ in length.
 */
export function keepPlace(e: { currentTarget: HTMLAnchorElement; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean }) {
  // A new tab starts at the top.
  if (e.metaKey || e.ctrlKey || e.shiftKey || scrollY < 40) return;
  const marks = [...document.querySelectorAll<HTMLElement>(MARKS)];
  // A mark that sticks to the screen says nothing about the scroll.
  const sticks = (el: Element | null): boolean => !!el && (/sticky|fixed/.test(getComputedStyle(el).position) || sticks(el.parentElement));
  // By the layout, not getBoundingClientRect: a heading may be in the middle of its entrance animation.
  const topOf = (el: HTMLElement | null) => {
    let y = -scrollY;
    for (; el; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
    return y;
  };
  let i = marks.length - 1;
  for (; i >= 0; i--) {
    if (marks[i].offsetHeight > 0 && topOf(marks[i]) <= innerHeight * 0.4 && !sticks(marks[i])) break;
  }
  const place = {
    to: e.currentTarget.pathname,
    at: Date.now(),
    count: marks.length,
    i,
    top: marks[i] && topOf(marks[i]),
    part: scrollY / (document.documentElement.scrollHeight - innerHeight),
  };
  try {
    sessionStorage.setItem('place', JSON.stringify(place));
    // Or the browser would jump to the section of the address.
    e.currentTarget.hash = '';
  } catch {
    // No storage: the page opens at the top.
  }
}

/** Inline script for the end of <body>: goes to the kept place before the first paint, and again once everything has loaded. */
export const PLACE = `(function(){try{var p=JSON.parse(sessionStorage.getItem("place"));sessionStorage.removeItem("place");if(!p||p.to!==location.pathname||Date.now()-p.at>2e4)return;var moved=false;function topOf(e){for(var y=-scrollY;e;e=e.offsetParent)y+=e.offsetTop;return y}function go(){if(moved)return;var m=document.querySelectorAll("${MARKS}"),e=m.length===p.count&&m[p.i];scrollTo({top:e?scrollY+topOf(e)-p.top:p.part*(document.documentElement.scrollHeight-innerHeight),behavior:"instant"})}["wheel","touchstart","pointerdown","keydown"].forEach(function(n){addEventListener(n,function(){moved=true},{once:true,passive:true})});go();addEventListener("load",function(){go();setTimeout(go,400)})}catch(e){}})()`;
