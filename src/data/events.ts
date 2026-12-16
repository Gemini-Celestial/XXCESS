@import "tailwindcss";

:root {
  --green: #054f1c;
  --green - dark: #033914;
  --green - soft: #eaf3ec;
  --yellow: #fece20;
  --ink: #0c2414;
  --muted: #5e6e63;
  --line: #dbe4dd;
  --soft: #f9efcb;
  --paper: #fef8e1;
  --white: #ffffff;
  --radius: 18px;
}

* { box- sizing: border - box; }
html { scroll - behavior: smooth; }
body { margin: 0; color: var(--ink); background: var(--paper); font - family: "DM Sans", sans - serif; }
button, input, textarea, select { font: inherit; }
button { cursor: pointer; }
img { display: block; max - width: 100 %; }
/* Text wrappers are block-level site-wide; several layouts (e.g. the hero title lines) rely on this. */
span, strong, small, em { display: block; }
h1, h2, h3, p { margin - top: 0; }
h1, h2, h3 { font - family: "Manrope", sans - serif; }

.site - header { position: sticky; top: 0; z - index: 50; height: 82px; background: rgba(254, 248, 225, .94); border - bottom: 1px solid var(--line); backdrop - filter: blur(16px); }
.header - inner { max - width: 1400px; height: 100 %; margin: auto; padding: 0 40px; position: relative; display: grid; grid - template - columns: 200px 1fr 200px; align - items: center; gap: 24px; }
.logo - button { border: 0; padding: 0; background: none; }
.logo { width: 158px; display: flex; align - items: center; }
.logo img { width: 100 %; height: auto; }
.logo - inverse { background: transparent; }
.nav { display: flex; align - items: center; justify - content: center; gap: 4px; }
.header - cta { justify - self: end; }
.mobile - contact { display: none; }
.nav - group { position: relative; }
.nav - link { display: flex; align - items: center; gap: 4px; padding: 15px 9px; border: 0; background: transparent; color: #304037; font - size: 13px; font - weight: 600; white - space: nowrap; }
.nav - link: hover, .nav - link.active { color: var(--green); }
.nav - link.active::after { content: ""; position: absolute; left: 10px; right: 10px; bottom: 7px; height: 2px; background: var(--yellow); }
.dropdown { opacity: 0; visibility: hidden; transform: translateY(8px); position: absolute; top: 100 %; left: 0; min - width: 210px; padding: 8px; background: var(--white); border: 1px solid var(--line); border - radius: 12px; box - shadow: 0 16px 45px rgba(2, 35, 12, .12); transition: .2s; }
.nav - group: hover.dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
.dropdown button { width: 100 %; padding: 10px 12px; text - align: left; color: var(--ink); background: transparent; border: 0; border - radius: 8px; font - size: 13px; }
.dropdown button:hover { color: var(--green); background: var(--green - soft); }
.btn { min - height: 45px; padding: 0 21px; border: 1px solid transparent; border - radius: 7px; display: inline - flex; align - items: center; justify - content: center; gap: 10px; font - weight: 700; font - size: 14px; transition: transform .2s, background .2s; }
.btn:hover { transform: translateY(-2px); }
.btn - primary { color: var(--white); background: var(--green); }
.btn - primary:hover { background: var(--green - dark); }
.btn - secondary { color: var(--green - dark); background: var(--yellow); }
.btn - ghost { color: var(--green); background: transparent; border - color: var(--green); }
.mobile - toggle { display: none; border: 0; background: transparent; color: var(--green); }

.hero { padding: 56px 0 0; overflow: hidden; background: linear - gradient(135deg, #fffdf3 0 %, #fef8e1 58 %, #f9efcb 100 %); }
.hero - grid { max - width: 1240px; padding: 0 40px 80px; margin: auto; display: flex; justify - content: center; text - align: center; }
.hero - copy { max - width: 1180px; display: flex; flex - direction: column; align - items: center; }
.hero h1 { margin: 0 0 26px; max - width: 1180px; color: var(--green); font - size: clamp(52px, 6vw, 82px); line - height: 1.08; letter - spacing: -.06em; font - weight: 800; }
.hero h1.hero - title { line - height: 1.08; }
.hero - main - line { white - space: nowrap; }
.hero - bridge { width: 100 %; margin - bottom: 40px; }
.hero - bridge svg { display: block; }
/* Banner at the top of inner pages: the bridge with the page title, and an optional tagline under it */
.page - hero { padding: 28px 0 0; overflow: hidden; background: var(--paper); }
.page - hero.hero - bridge { margin - bottom: 0; }
.page - hero - tagline { max - width: 760px; margin: 0 auto; padding: 26px 40px 0; text - align: center; color: var(--muted); font: 500 19px / 1.5 "DM Sans", sans - serif; text - wrap: balance; }
@media(max - width: 760px) { .page - hero { padding - top: 20px; } .page - hero - tagline { padding: 20px 22px 0; font - size: 17px; } }
.bridge - chain { fill: none; stroke: var(--green); stroke - dasharray: 14 3; }
.bridge - pylon, .bridge - deck, .bridge - rail { fill: var(--green); }
.bridge - mark { stroke: var(--yellow); stroke - width: 1.6; stroke - dasharray: 10 8; }
.bridge - hanger { stroke: var(--green); stroke - width: 1.5; animation: bridge - hang .8s cubic - bezier(.2, .8, .2, 1) both; animation - delay: var(--d, 0ms); }
.bridge - text { fill: var(--green); font - family: "Manrope", sans - serif; font - weight: 800; }
/* City, traffic and helicopter behind and on the bridge */
.city - far { fill: rgba(5, 79, 28, .075); }
.city - mid { fill: rgba(5, 79, 28, .12); }
.city - near { fill: rgba(5, 79, 28, .19); }
.city - sheen { fill: #fff; fill - opacity: .22; }
.city - beacon { fill: #e0453b; animation: beacon 2.4s ease -in -out infinite; }
.tone - green { color: var(--green); }
.tone - yellow { color: var(--yellow); }
.tone - grey { color: #7b8a80; }
.tone - dark { color: #2b3a31; }
.bridge - vehicle { animation - timing - function: linear; animation - iteration - count: infinite; animation - fill - mode: both; }
.wheel { transform - box: fill - box; transform - origin: center; animation: wheel - spin .45s linear infinite; }
.drum - spiral { animation: drum - turn .9s linear infinite; }
@keyframes bridge - drive { from { transform: translateX(-180px); } to { transform: translateX(calc(var(--w) * 1px + 180px)); } }
@keyframes bridge - drive - back { from { transform: translateX(calc(var(--w) * 1px + 180px)); } to { transform: translateX(-180px); } }
@keyframes wheel - spin { to { transform: rotate(360deg); } }
@keyframes drum - turn { to { stroke - dashoffset: -14; } }
@keyframes beacon { 0 %, 60 %, 100 % { opacity: .15; } 20 % { opacity: 1; } }
.bridge - heli { color: var(--green); animation: bridge - fly 34s linear infinite; animation - delay: -6s; }
.heli - bob { animation: heli - bob 3.2s ease -in -out infinite alternate; }
.heli - rotor, .heli - tail - rotor { transform - box: fill - box; transform - origin: center; animation: heli - spin .11s linear infinite alternate; }
.heli - tail - rotor { animation - duration: .08s; }
.heli - beacon { animation: beacon 1.2s ease -in -out infinite; }
.heli - strobe { animation: beacon 1.2s ease -in -out .6s infinite; }
@keyframes bridge - fly { 0 % { transform: translateX(-180px); } 72 %, 100 % { transform: translateX(calc(var(--w) * 1px + 180px)); } }
@keyframes heli - bob { from { transform: translateY(-5px) rotate(-1.5deg); } to { transform: translateY(5px) rotate(1deg); } }
@keyframes heli - spin { from { transform: scaleX(1); } to { transform: scaleX(.12); } }
@keyframes bridge - hang { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.visually - hidden { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white - space: nowrap; border: 0; }
.hero - copy > p { max - width: 640px; color: var(--muted); font - size: 18px; line - height: 1.65; }
.hero - actions { margin - top: 34px; display: flex; justify - content: center; gap: 12px; flex - wrap: wrap; }
.hero - explore { width: 200px; }
.marquee - wrap { position: relative; overflow: hidden; padding: 0 0 30px; }
.marquee - wrap:: before, .marquee - wrap::after { content: ""; position: absolute; top: 0; bottom: 30px; width: 12 %; z - index: 2; pointer - events: none; }
.marquee - wrap::before { left: 0; background: linear - gradient(90deg, white, transparent); }
.marquee - wrap::after { right: 0; background: linear - gradient(-90deg, white, transparent); }
.marquee { width: max - content; display: flex; gap: 16px; animation: scroll 36s linear infinite; }
.marquee img { width: 340px; height: 220px; object - fit: cover; border - radius: 14px; }
@keyframes scroll { to { transform: translateX(calc(-50 % - 8px)); } }
/* Scroll-in for sections (class added by App.tsx) */
.reveal { opacity: 0; transform: translateY(36px); transition: opacity .7s ease, transform .7s cubic - bezier(.2, .7, .2, 1); }
.reveal.in - view { opacity: 1; transform: none; }
@media(prefers - reduced - motion: reduce) { .reveal { opacity: 1; transform: none; transition: none; } }
@media(prefers - reduced - motion: reduce) { .marquee { animation - play - state: paused; } .bridge - hanger { animation: none; } .bridge - traffic, .bridge - heli { display: none; } .wheel, .drum - spiral, .city - beacon { animation: none; } }

.section { max - width: 1240px; margin: auto; padding: 110px 40px; }
.section.soft { max - width: none; padding - left: max(40px, calc((100vw - 1160px) / 2)); padding - right: max(40px, calc((100vw - 1160px) / 2)); background: var(--soft); }
.section - heading { max - width: 650px; margin - bottom: 45px; }
.section - heading.center { margin - left: auto; margin - right: auto; text - align: center; }
.eyebrow { display: inline - block; margin - bottom: 14px; color: var(--green); font - size: 11px; line - height: 1; font - weight: 800; letter - spacing: .16em; }
.eyebrow.light { color: var(--yellow); }
.section - heading h2, .cta - band h2 { margin - bottom: 14px; color: var(--green); font - size: clamp(34px, 4vw, 52px); line - height: 1.1; letter - spacing: -.04em; }
.section - heading p { margin - bottom: 0; color: var(--muted); font - size: 17px; line - height: 1.7; }
.messages { display: grid; grid - template - columns: 1fr; gap: 24px; }
.president - message { min - height: 575px; overflow: hidden; display: grid; grid - template - columns: 1fr 1fr; border: 16px solid rgba(5, 79, 28, .32); background: var(--white); }
.president - photo { min - height: 540px; overflow: hidden; background: var(--soft); }
.president - photo img { width: 100 %; height: 100 %; object - fit: cover; }
.president - copy { padding: 48px 40px; display: flex; flex - direction: column; justify - content: center; align - items: start; font - family: "Poppins", "DM Sans", sans - serif; }
.president - copy.quote { color: rgba(5, 79, 28, .2); font - family: "Poppins", sans - serif; font - weight: 900; }
.president - copy h3 { margin: 6px 0 14px; color: var(--green); font: 600 13px / 1.4 "Poppins", sans - serif; letter - spacing: .14em; }
.president - copy p { margin: 0 0 12px; color: #4a5565; font: 400 15px / 1.68 "Times New Roman", Times, serif; }
.president - copy p: last - of - type { margin - bottom: 25px; }
.president - copy.signature - line { width: 48px; height: 2px; margin - bottom: 22px; background: var(--yellow); }
.president - copy strong { color: var(--green); font: 700 18px / 1.55 "Poppins", sans - serif; }
.president - copy span { color: var(--green); font: 600 14px / 1.5 "Poppins", sans - serif; }
.president - copy small { color: #99a1af; font: 400 12px / 1.5 "Poppins", sans - serif; }
.quote { height: 40px; color: var(--yellow); font: 800 70px / 1 serif; }
.events - section.section - heading h2 { width: 310px; }
.events - section.text - link { align - self: flex - start; }
.heading - row { display: flex; align - items: end; justify - content: space - between; gap: 20px; margin - bottom: 44px; }
.heading - row.section - heading { margin: 0; }
.card - grid { display: grid; grid - template - columns: repeat(auto - fill, minmax(300px, 1fr)); gap: 22px; }
.event - card { overflow: hidden; border: 1px solid var(--line); border - radius: var(--radius); background: var(--white); transition: transform .25s, box - shadow .25s; }
.event - card:hover { transform: translateY(-6px); box - shadow: 0 20px 50px rgba(2, 35, 12, .1); }
.clickable - card { cursor: pointer; }
.clickable - card: focus - visible { outline: 3px solid var(--yellow); outline - offset: 4px; }
.card - image { height: 230px; position: relative; overflow: hidden; background: var(--soft); }
.card - image img { width: 100 %; height: 100 %; object - fit: cover; transition: transform .5s; }
.event - card:hover img { transform: scale(1.04); }
.status { position: absolute; top: 15px; left: 15px; padding: 7px 10px; border - radius: 4px; color: var(--green); background: var(--yellow); font - size: 10px; font - weight: 800; text - transform: uppercase; letter - spacing: .08em; }
.status.past { color: var(--white); background: rgba(5, 79, 28, .88); }
.card - body { padding: 25px; }
.date { display: flex; align - items: center; gap: 7px; color: var(--green); font - size: 11px; font - weight: 800; letter - spacing: .08em; }
.card - body h3 { margin: 14px 0 9px; font - size: 22px; letter - spacing: -.025em; }
.card - body p { min - height: 68px; color: var(--muted); font - size: 14px; line - height: 1.6; }
.text - link { padding: 0; border: 0; display: inline - flex; align - items: center; gap: 8px; color: var(--green); background: transparent; font - weight: 700; font - size: 13px; }
.cta - band { max - width: 1160px; margin: 20px auto 110px; padding: 58px 64px; border - radius: var(--radius); display: flex; flex - direction: column; align - items: center; gap: 4px; color: var(--white); background: var(--green); text - align: center; }
.cta - band h2 { color: var(--white); margin - bottom: 10px; }
.cta - band p { margin: 0; color: rgba(255, 255, 255, .72); }
.cta - actions { margin - top: 30px; display: flex; flex - wrap: wrap; justify - content: center; align - items: center; gap: 12px; }
.cta - band.btn - ghost { color: var(--white); border - color: rgba(255, 255, 255, .7); }
.cta - band.btn - ghost:hover { background: rgba(255, 255, 255, .08); }

.split - section { display: block; }
.split - section.body - copy { max - width: none; }
.body - copy { color: var(--muted); font - size: 18px; line - height: 1.8; }
.body - copy + .body - copy { margin - top: 18px; }
.principles { margin - top: 48px; display: grid; grid - template - columns: repeat(2, 1fr); gap: 13px; }
.principles > div { padding: 24px; display: grid; grid - template - columns: 34px 1fr; gap: 12px; align - items: center; align - content: start; border: 1px solid var(--line); border - radius: 12px; }
.principles svg { color: var(--green); }
/* feature icons sit on a soft rounded tile */
.contact - item svg { width: 26px; height: 26px; }
.principles svg { width: 32px; height: 32px; }
.contact - item svg { box - sizing: content - box; padding: 9px; border - radius: 14px; background: var(--soft); box - shadow: inset 0 0 0 1px rgba(5, 79, 28, .08); }
.principles p { grid - column: 1 / -1; margin: 0; color: var(--muted); font - size: 14px; line - height: 1.55; }
.values - title { margin: 56px 0 18px; color: var(--green); font - size: 28px; line - height: 1.2; letter - spacing: -.03em; }
.values - grid { display: grid; grid - template - columns: repeat(3, 1fr); gap: 13px; }
.values - grid strong { margin - bottom: 8px; color: var(--green); font - size: 16px; }
.values - grid p { margin: 0; color: var(--muted); font - size: 14px; line - height: 1.55; }
.profile - grid { display: grid; grid - template - columns: repeat(auto - fit, minmax(260px, 320px)); justify - content: center; gap: 20px; }
.profile - card { padding: 24px; border: 1px solid var(--line); border - radius: 14px; background: var(--white); }
/* Photo frame shaped like the CESS emblem: the emblem is the leftmost 130px of the 512px-wide logo, so the mask is stretched to 512/130 of the frame width. */
.profile - avatar { width: 100 %; aspect - ratio: 1; margin: 0 auto 22px; background: var(--green - soft) center / cover no - repeat; -webkit - mask: url("./assets/avatar-mask.webp") center / 100 % 100 % no - repeat; mask: url("./assets/avatar-mask.webp") center / 100 % 100 % no - repeat; }
.profile - card h3 { margin - bottom: 4px; font - size: 18px; }
.profile - card > span { color: var(--green); font - size: 12px; font - weight: 700; }
.profile - card p { color: var(--muted); font - size: 11px; line - height: 1.5; }
.profile - phone { margin - top: 10px; display: inline - flex; align - items: center; gap: 6px; color: var(--green); font - size: 12px; font - weight: 700; text - decoration: none; }
.profile - phone:hover { text - decoration: underline; }
.division - grid { display: grid; grid - template - columns: 1fr 1fr; gap: 22px; }
.division - grid article { position: relative; padding: 40px; border: 1px solid var(--line); border - radius: var(--radius); }
.division - logo { height: 48px; width: auto; object - fit: contain; }
.division - grid h3 { margin: 22px 0 10px; font - size: 27px; }
.division - grid p { max - width: 470px; color: var(--muted); line - height: 1.7; }
.form - section { display: grid; grid - template - columns: 1fr 1.2fr; gap: 90px; }
.form { padding: 34px; border: 1px solid var(--line); border - radius: var(--radius); background: var(--white); box - shadow: 0 20px 55px rgba(2, 35, 12, .06); }
.field - row { display: grid; grid - template - columns: 1fr 1fr; gap: 14px; }
.form label { margin - bottom: 18px; display: flex; flex - direction: column; gap: 8px; color: var(--ink); font - size: 12px; font - weight: 700; }
.form input, .form textarea, .form select { width: 100 %; padding: 13px 14px; color: var(--ink); background: var(--soft); border: 1px solid transparent; border - radius: 7px; outline: none; font - size: 14px; font - weight: 400; }
.form input: focus, .form textarea: focus, .form select:focus { border - color: var(--green); }
.form textarea { resize: vertical; }
.tabs { padding: 4px; display: flex; border - radius: 8px; background: var(--soft); }
.tabs button { padding: 10px 18px; border: 0; border - radius: 6px; color: var(--muted); background: transparent; font - size: 13px; font - weight: 700; }
.tabs button.selected { color: var(--white); background: var(--green); }
.gallery { display: grid; grid - template - columns: repeat(3, 1fr); grid - auto - rows: 250px; gap: 16px; }
.gallery article { position: relative; overflow: hidden; border - radius: 13px; }
.gallery img { width: 100 %; height: 100 %; object - fit: cover; transition: transform .5s; }
.gallery article:hover img { transform: scale(1.05); }
.gallery article > div { position: absolute; inset: auto 0 0; padding: 22px; display: flex; align - items: end; justify - content: space - between; color: var(--white); background: linear - gradient(transparent, rgba(0, 0, 0, .75)); }
.gallery span { font: 700 18px "Manrope"; }
.newsletter - latest.section - heading { margin - bottom: 28px; }
.empty - note { margin: 0; color: var(--muted); font - size: 17px; }
.release - link { display: block; padding: 18px 0; border - bottom: 1px solid var(--line); color: var(--green); font: 700 20px / 1.3 "Manrope", sans - serif; text - decoration: none; }
.newsletter { display: grid; grid - template - columns: 1fr .8fr; align - items: center; gap: 80px; }
.newsletter - form { display: grid; grid - template - columns: 1fr auto; gap: 10px; }
.newsletter - form input { min - width: 0; height: 48px; padding: 13px 14px; color: var(--ink); background: var(--white); border: 1px solid var(--line); border - radius: 7px; outline: none; font - size: 14px; }
.newsletter - form input:focus { border - color: var(--green); }
.newsletter.section - heading { margin - bottom: 0; }
.impact - grid { display: grid; grid - template - columns: repeat(3, 1fr); gap: 18px; }
.impact - grid article { padding: 35px; border: 1px solid rgba(5, 79, 28, .09); border - radius: 20px; box - shadow: 0 1px 2px rgba(2, 35, 12, .04), 0 12px 32px rgba(2, 35, 12, .05); }
.impact - grid svg { width: 38px; height: 38px; color: var(--green); }
.impact - grid h3 { margin: 45px 0 12px; font - size: 21px; }
.impact - grid p { margin: 0; color: var(--muted); line - height: 1.65; }
.contact - grid { display: grid; grid - template - columns: 1.15fr .85fr; gap: 80px; }
.contact - grid aside { padding: 40px; border - radius: var(--radius); background: var(--soft); }
.contact - grid aside h2 { margin - bottom: 35px; color: var(--green); font - size: 32px; }
.contact - item { padding: 19px 0; border - bottom: 1px solid var(--line); display: grid; grid - template - columns: 44px 1fr; gap: 14px; align - items: center; }
.contact - item svg { color: var(--green); background: var(--white); }
.contact - item div { display: flex; flex - direction: column; gap: 5px; }
.contact - item small { color: var(--muted); font - size: 9px; font - weight: 800; letter - spacing: .12em; }
.contact - item strong { font - size: 14px; line - height: 1.5; }
.social - card { margin - top: 30px; padding: 22px; color: var(--white); background: var(--green); border - radius: 10px; display: flex; flex - direction: column; gap: 6px; }
.social - card span { color: var(--yellow); font - size: 9px; font - weight: 800; letter - spacing: .12em; }

.detail - hero { padding: 85px max(40px, calc((100vw - 1160px) / 2)); color: var(--white); background: var(--green); }
.detail - hero h1 { max - width: 900px; margin: 15px 0 18px; font - size: clamp(42px, 6vw, 72px); line - height: 1.08; letter - spacing: -.05em; }
.detail - back { margin - bottom: 55px; padding: 0; border: 0; display: flex; align - items: center; gap: 8px; color: var(--yellow); background: transparent; font - size: 13px; font - weight: 700; }
.detail - back svg { transform: rotate(180deg); }
.detail - meta { width: max - content; margin - top: 28px; padding: 9px 13px; border - radius: 5px; display: flex; align - items: center; gap: 8px; color: var(--green); background: var(--yellow); font - size: 11px; font - weight: 800; letter - spacing: .08em; }
.detail - content { display: grid; grid - template - columns: minmax(0, 1fr); align - items: start; gap: 44px; }
.detail - content > img { order: 2; width: 100 %; max - height: 460px; object - fit: cover; border - radius: var(--radius); }
.detail - subtitle { max - width: 720px; margin: 0 0 4px; color: rgba(255, 255, 255, .72); font - size: 18px; line - height: 1.7; }
.post - section { max - width: 800px; padding - top: 70px; padding - bottom: 90px; }
.post - body { color: var(--ink); font - size: 18px; line - height: 1.8; overflow - wrap: anywhere; }
.post - body p { margin: 0 0 20px; }
.post - body span, .post - body strong, .post - body em, .post - body small { display: inline; }
.post - body h1, .post - body h2 { margin: 44px 0 14px; color: var(--green); font - size: 32px; line - height: 1.2; letter - spacing: -.03em; }
.post - body h3, .post - body h4 { margin: 34px 0 10px; color: var(--green); font - size: 24px; line - height: 1.25; letter - spacing: -.02em; }
.post - body a { color: var(--green); text - decoration: underline; text - underline - offset: 3px; }
.post - body ul, .post - body ol { margin: 0 0 20px; padding - left: 26px; }
.post - body ul { list - style: disc; }
.post - body ol { list - style: decimal; }
.post - body li { margin - bottom: 8px; }
.post - body blockquote { margin: 28px 0; padding: 4px 0 4px 22px; border - left: 4px solid var(--yellow); color: var(--muted); }
.post - body img { max - width: 100 %; height: auto; border - radius: 12px; }
.post - body figure { margin: 30px 0; }
.post - body figcaption { margin - top: 10px; color: var(--muted); font - size: 14px; text - align: center; }
.post - body hr { margin: 40px 0; border: 0; border - top: 1px solid var(--line); }
.post - body pre { margin: 0 0 20px; padding: 16px; overflow - x: auto; border - radius: 10px; background: var(--soft); font - size: 14px; }
.post - body table { display: block; max - width: 100 %; margin: 0 0 20px; overflow - x: auto; border - collapse: collapse; font - size: 15px; }
.post - body th, .post - body td { padding: 8px 12px; border: 1px solid var(--line); text - align: left; }
.post - original { margin - top: 40px; }
.inline - link { color: var(--green); font - weight: 700; }
.feedback - frame { width: 100 %; height: 820px; border: 1px solid var(--line); border - radius: var(--radius); background: var(--white); }
.feedback - note { margin: 0; color: var(--muted); line - height: 1.7; }
.form - error { margin: 14px 0 0; color: #b42318; font - size: 14px; line - height: 1.5; }
.hp - field { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }
.detail - content h2 { color: var(--green); font - size: 38px; letter - spacing: -.04em; }
.detail - content p { margin - bottom: 18px; color: var(--muted); font - size: 17px; line - height: 1.8; }
.detail - content.btn { margin - top: 15px; }

footer { width: 100 %; color: var(--white); background: #032f12; }
.footer - main { max - width: 1240px; margin: auto; padding: 75px 40px 55px; display: grid; grid - template - columns: 1.1fr 1fr 1.2fr; gap: 70px; }
.footer - brand p { max - width: 290px; margin: 25px 0 18px; color: rgba(255, 255, 255, .58); font - size: 13px; line - height: 1.7; }
.footer - brand > strong { color: var(--yellow); font - size: 13px; }
.social - links { margin - top: 20px; display: flex; gap: 9px; }
.social - links a { width: 36px; height: 36px; display: grid; place - items: center; color: var(--white); border: 1px solid rgba(255, 255, 255, .2); border - radius: 50 %; transition: color .2s, border - color .2s, background .2s; }
.social - links a:hover { color: var(--green); border - color: var(--yellow); background: var(--yellow); }
.footer - links { display: grid; grid - template - columns: 1fr 1fr; gap: 35px; }
.footer - links div { display: flex; flex - direction: column; align - items: start; gap: 13px; }
.footer - links span, .footer - signup > span { margin - bottom: 7px; color: var(--yellow); font - size: 9px; font - weight: 800; letter - spacing: .16em; }
.footer - links button { padding: 0; color: rgba(255, 255, 255, .7); background: none; border: 0; font - size: 13px; }
.footer - links button:hover { color: var(--white); }
.footer - signup h3 { font - size: 20px; }
.footer - signup form { display: grid; grid - template - columns: 1fr auto; gap: 10px; }
.footer - signup input { min - width: 0; height: 48px; padding: 13px; color: var(--white); background: rgba(255, 255, 255, .08); border: 1px solid rgba(255, 255, 255, .15); border - radius: 7px; outline: none; }
.footer - signup form button { height: 48px; padding: 0 18px; display: grid; place - items: center; border: 0; border - radius: 7px; color: var(--green); background: var(--yellow); font - weight: 800; font - size: 12px; }
.footer - bottom { max - width: 1160px; margin: auto; padding: 22px 0; border - top: 1px solid rgba(255, 255, 255, .1); display: flex; justify - content: space - between; color: rgba(255, 255, 255, .42); font - size: 10px; }

@media(max - width: 1100px) {
  .header - inner { padding: 0 24px; display: flex; justify - content: space - between; }
  .mobile - toggle { display: block; }
  .header - cta { display: none; }
  .nav { display: none; position: absolute; top: 81px; left: 0; right: 0; max - height: calc(100vh - 81px); overflow: auto; padding: 20px; background: var(--paper); border - bottom: 1px solid var(--line); }
  .nav.nav - open { display: block; }
  .mobile - contact { display: block; }
  .nav - group { border - bottom: 1px solid var(--line); }
  .nav - link { width: 100 %; padding: 15px 4px; justify - content: space - between; }
  .nav - link.active::after { display: none; }
  .nav - link svg { transition: transform .2s; }
  .nav - group.open.nav - link svg { transform: rotate(180deg); }
  .dropdown { display: none; opacity: 1; visibility: visible; transform: none; position: static; min - width: 0; padding: 0 0 12px 10px; border: 0; border - radius: 0; box - shadow: none; background: transparent; }
  .nav - group.open.dropdown { display: block; }
  .dropdown button { padding: 11px 12px; color: var(--muted); font - size: 14px; }
  .nav > .btn { width: 100 %; margin - top: 16px; }
  .profile - grid { grid - template - columns: repeat(2, minmax(0, 320px)); }
  .footer - main { grid - template - columns: 1fr 1fr; }
  .footer - signup { grid - column: 1 / -1; }
  .footer - bottom { margin: 0 40px; }
}

@media(max - width: 760px) {
  .header - inner { padding: 0 18px; }
  .hero { padding - top: 40px; }
  .hero - grid { padding: 0 22px 55px; grid - template - columns: 1fr; gap: 35px; }
  .hero h1 { font - size: 52px; }
  .hero - main - line { white - space: normal; }
  .marquee img { width: 270px; height: 180px; }
  .section, .section.soft { padding: 75px 22px; }
  .section - heading { margin - bottom: 30px; }
  .messages, .president - message, .card - grid, .split - section, .form - section, .division - grid, .newsletter, .contact - grid, .detail - content, .principles, .values - grid { grid - template - columns: 1fr; }
  .president - message { border - width: 9px; }
  .president - photo { min - height: 430px; }
  .president - copy { padding: 36px 25px; }
  .heading - row { align - items: start; flex - direction: column; }
  .card - image { height: 220px; }
  .cta - band { margin: 0 22px 75px; padding: 40px 28px; }
  .detail - hero { padding: 60px 22px; }
  .principles > div { grid - template - columns: 34px 1fr; }
  .principles p { grid - column: 1 / -1; }
  .profile - grid { grid - template - columns: 1fr 1fr; gap: 10px; }
  .profile - card { padding: 16px; }
  .field - row { grid - template - columns: 1fr; gap: 0; }
  .newsletter - form { grid - template - columns: 1fr; }
  .post - section { padding - top: 50px; padding - bottom: 70px; }
  .post - body { font - size: 17px; }
  .post - body h1, .post - body h2 { font - size: 26px; }
  .feedback - frame { height: 900px; }
  .gallery { grid - template - columns: 1fr 1fr; grid - auto - rows: 180px; }
  .impact - grid { grid - template - columns: 1fr; }
  .footer - main { padding: 60px 22px 40px; grid - template - columns: 1fr; gap: 45px; }
  .footer - signup { grid - column: auto; }
  .footer - bottom { margin: 0 22px; flex - direction: column; gap: 8px; }
}

@media(max - width: 440px) {
  .hero h1 { font - size: 44px; }
  .hero - actions.btn { width: 100 %; }
  .profile - grid { grid - template - columns: minmax(0, 320px); }
  .form { padding: 24px 18px; }
  .tabs { width: 100 %; }
  .tabs button { flex: 1; }
}


.popup - backdrop { position: fixed; inset: 0; z - index: 100; padding: 22px; display: grid; place - items: center; background: rgba(3, 25, 10, .5); }
.popup { width: 100 %; max - width: 420px; padding: 38px 32px 32px; border - radius: var(--radius); display: flex; flex - direction: column; align - items: center; gap: 18px; background: var(--white); text - align: center; box - shadow: 0 30px 80px rgba(2, 35, 12, .3); }
.popup - icon { width: 56px; height: 56px; display: grid; place - items: center; border - radius: 50 %; color: var(--green); background: var(--yellow); }
.popup p { margin: 0; color: var(--ink); font: 700 19px / 1.45 "Manrope", sans - serif; letter - spacing: -.02em; }
/* ---- Event and detail page banner ---- */
.event - hero { position: relative; background: var(--paper); }
.event - hero.bridge { padding - top: 28px; }
.event - scene { display: block; width: 100 %; height: clamp(180px, 19vw, 260px); }
.event - back { position: absolute; z - index: 3; top: 18px; left: max(22px, calc((100vw - 1160px) / 2)); padding: 9px 15px 9px 12px; border: 0; border - radius: 999px; display: flex; align - items: center; gap: 8px; color: var(--green); background: rgba(255, 255, 255, .94); box - shadow: 0 2px 12px rgba(5, 79, 28, .2); font - size: 13px; font - weight: 700; }
.event - back svg { transform: rotate(180deg); }
.event - hero - text { padding: 34px 22px 8px; display: flex; flex - direction: column; align - items: center; gap: 12px; text - align: center; }
.event - hero.bridge.event - hero - text { padding - top: 24px; }
.event - hero - text h1 { max - width: 900px; margin: 0; color: var(--green); font - size: clamp(40px, 6vw, 72px); line - height: 1.06; letter - spacing: -.05em; text - wrap: balance; }
.event - date { margin: 0; display: flex; align - items: center; justify - content: center; gap: 9px; color: var(--green); font: 600 18px / 1.3 "DM Sans", sans - serif; }
.event - date svg { flex: none; }
.previous - grid { display: grid; gap: 12px; }
.previous - grid img { width: 100 %; height: 100 %; min - height: 0; object - fit: cover; border - radius: var(--radius); background: var(--soft); }
.previous - grid.n1 { grid - template - columns: 1fr; grid - auto - rows: clamp(220px, 34vw, 420px); }
.previous - grid.n2 { grid - template - columns: 1fr 1fr; grid - auto - rows: clamp(200px, 26vw, 320px); }
.previous - grid.n3 { grid - template - columns: 2fr 1fr; grid - auto - rows: 200px; }
.previous - grid.n3 img: first - child { grid - row: span 2; }
.previous - grid.n4 { grid - template - columns: 2fr 1fr 1fr; grid - auto - rows: 190px; }
.previous - grid.n4 img: first - child { grid - row: span 2; }
.previous - grid.n4 img: last - child { grid - column: 2 / span 2; }
.previous - link { margin - top: 26px; padding: 0; border: 0; background: transparent; font: inherit; font - weight: 700; }
@media(max - width: 760px) {
  .event - back { left: 16px; top: 14px; }
  .event - hero - text { padding: 28px 22px 4px; }
  .event - date { font - size: 16px; }
  .previous - grid.n3, .previous - grid.n4 { grid - template - columns: 1fr 1fr; grid - auto - rows: 150px; }
  .previous - grid.n3 img: first - child, .previous - grid.n4 img: first - child { grid - row: auto; grid - column: 1 / span 2; }
  .previous - grid.n4 img: last - child { grid - column: 1 / span 2; }
}

/* ---- Moving parts of the event scenes ---- */
.scene - run { animation: scene - run - 1 14s linear infinite; }
.pace - 1 { animation - name: scene - run - 1; }
@keyframes scene - run - 1 { 0 % { transform: translateX(-90px); } 50 %, 100 % { transform: translateX(1530px); } }
.pace - 2 { animation - name: scene - run - 2; }
@keyframes scene - run - 2 { 0 % { transform: translateX(-90px); } 54 %, 100 % { transform: translateX(1530px); } }
.pace - 3 { animation - name: scene - run - 3; }
@keyframes scene - run - 3 { 0 % { transform: translateX(-90px); } 58 %, 100 % { transform: translateX(1530px); } }
.pace - 4 { animation - name: scene - run - 4; }
@keyframes scene - run - 4 { 0 % { transform: translateX(-90px); } 62 %, 100 % { transform: translateX(1530px); } }
.pace - 5 { animation - name: scene - run - 5; }
@keyframes scene - run - 5 { 0 % { transform: translateX(-90px); } 66 %, 100 % { transform: translateX(1530px); } }
/* each runner crosses the width in 50-66% of a 14s loop (7s to 9.3s), then waits off-screen before the next race */
/* run cycle: thigh drives forward, the knee folds on the way through, arms swing against the legs */
.run - thigh { animation: run - thigh .62s ease -in -out infinite; }
.run - shin { animation: run - shin .62s ease -in -out infinite; }
.run - arm { animation: run - arm .62s ease -in -out infinite; }
.run - alt { animation - delay: -.31s; }
@keyframes run - thigh { 0 %, 100 % { transform: rotate(-48deg); } 50 % { transform: rotate(32deg); } }
@keyframes run - shin { 0 %, 28 % { transform: rotate(8deg); } 55 % { transform: rotate(105deg); } 80 % { transform: rotate(40deg); } 100 % { transform: rotate(8deg); } }
@keyframes run - arm { 0 %, 100 % { transform: rotate(-65deg); } 50 % { transform: rotate(55deg); } }
.scene - flag { animation: flag - sway 2.6s ease -in -out infinite alternate; }
@keyframes flag - sway { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }
.scene - beam { animation: beam - pulse 3.5s ease -in -out infinite alternate; }
@keyframes beam - pulse { from { opacity: .5; } to { opacity: 1; } }
/* blueprint: the frame draws itself once, then the bracing breathes gently */
.scene - draw { stroke - dasharray: 1; stroke - dashoffset: 1; animation: scene - draw 1.4s ease - out both; }
.scene - draw.dashed { stroke - dasharray: .035 .03; stroke - dashoffset: 0; opacity: 0; animation - name: scene - fade -in; }
@keyframes scene - draw { to { stroke - dashoffset: 0; } }
@keyframes scene - fade -in { to { opacity: 1; } }
.scene - brace { animation: brace - glow 3.2s ease -in -out infinite alternate; }
@keyframes brace - glow { from { opacity: .55; } to { opacity: 1; } }
@media(prefers - reduced - motion: reduce) {
  .scene - run { animation: none; transform: translateX(560px); }
  .scene - flag, .scene - beam, .scene - brace, .run - thigh, .run - shin, .run - arm { animation: none; }
  .scene - draw, .scene - draw.dashed { animation: none; stroke - dashoffset: 0; opacity: 1; }
}
.event - hero + .detail - content { padding - top: 56px; }

/* ---------- Cards: one consistent family ---------- */
.event - card, .profile - card, .division - grid article, .principles > div {
  border: 1px solid rgba(5, 79, 28, .09); border - radius: 20px; background: var(--white);
  box - shadow: 0 1px 2px rgba(2, 35, 12, .04), 0 12px 32px rgba(2, 35, 12, .05);
  transition: transform .28s ease, box - shadow .28s ease, border - color .28s ease;
}
.event - card: hover, .division - grid article: hover, .profile - card:hover { transform: translateY(-6px); border - color: rgba(5, 79, 28, .22); box - shadow: 0 2px 4px rgba(2, 35, 12, .05), 0 24px 52px rgba(2, 35, 12, .12); }
/* event + story cards */
.event - card { display: flex; flex - direction: column; overflow: hidden; }
.card - image::after { content: ""; position: absolute; inset: auto 0 0; height: 45 %; background: linear - gradient(transparent, rgba(2, 35, 12, .28)); pointer - events: none; }
.status { z - index: 1; border - radius: 999px; padding: 7px 12px; }
.card - body { flex: 1; display: flex; flex - direction: column; padding: 24px 26px 22px; }
.card - body h3 { margin: 12px 0 10px; font - size: 21px; line - height: 1.25; }
.card - body p { min - height: 0; flex: 1; margin: 0 0 20px; }
.event - card.text - link, .division - grid.text - link { margin - top: auto; padding - top: 16px; border - top: 1px solid var(--line); justify - content: space - between; }
.event - card.text - link svg, .division - grid.text - link svg { padding: 5px; box - sizing: content - box; width: 16px; height: 16px; border - radius: 50 %; color: var(--green); background: var(--green - soft); transition: transform .25s, background .25s, color .25s; }
.event - card: hover.text - link svg, .division - grid article: hover.text - link svg { transform: translateX(4px); color: var(--green); background: var(--yellow); }
/* excos */
.profile - card { padding: 22px 22px 24px; text - align: center; }
.profile - card.profile - avatar { margin - bottom: 20px; }
.profile - card h3 { font - size: 19px; }
.profile - card > span { display: block; }
.profile - card p { margin: 6px 0 0; }
.profile - phone { margin - top: 14px; padding: 8px 14px; border - radius: 999px; background: var(--green - soft); }
.profile - phone:hover { text - decoration: none; background: var(--yellow); }
/* subdivisions */
.division - grid article { display: flex; flex - direction: column; align - items: flex - start; padding: 36px; }
.division - grid article::before { content: ""; position: absolute; left: 36px; top: 0; width: 56px; height: 4px; border - radius: 0 0 4px 4px; background: var(--yellow); }
.division - grid p { flex: 1; margin - bottom: 24px; }
.division - grid.text - link { width: 100 %; }
/* mission, vision and values */
.principles > div { position: relative; overflow: hidden; }
.form { border - radius: 22px; border - color: rgba(5, 79, 28, .09); }
.section.soft.event - card, .section.soft.profile - card, .section.soft.values - grid > div { border - color: transparent; }
@media(max - width: 760px) {
  .division - grid article { padding: 28px 24px; }
  .division - grid article::before { left: 24px; }
}
@media(prefers - reduced - motion: reduce) { .event - card, .profile - card, .division - grid article { transition: none; } .event - card: hover, .division - grid article: hover, .profile - card:hover { transform: none; } }

/* ---------- Footer wordmark ---------- */
footer { overflow: hidden; }
.footer - wordmark { display: block; width: calc(100 % - 80px); max - width: 1160px; height: auto; margin: 10px auto 18px; user - select: none; }
.footer - wordmark text { font - family: "Manrope", sans - serif; font - weight: 800; font - size: 150px; }
@media(max - width: 760px) { .footer - wordmark { width: calc(100 % - 44px); margin - top: 0; } }

/* ---------- Tilt on hover ---------- */
: is(.event - card, .profile - card, .division - grid article, .impact - grid article, .principles > div, .gallery article, .president - message, .contact - item, .resource - card) { --r: 0deg; will - change: transform; }
: is(.event - card, .profile - card, .division - grid article, .impact - grid article, .principles > div, .gallery article, .president - message, .contact - item, .resource - card):hover {
  transform: rotate(var(--r)) translateY(-6px) scale(1.025);
}
.tilting { transition: transform .12s ease - out, box - shadow .3s ease, border - color .3s ease!important; }
.impact - grid article, .principles > div, .contact - item, .gallery article { transition: transform .35s cubic - bezier(.2, .7, .2, 1), box - shadow .3s ease; }
.impact - grid article: hover, .principles > div: hover, .contact - item:hover { box - shadow: 0 24px 52px rgba(2, 35, 12, .12); }
.gallery article { overflow: hidden; border - radius: 16px; }
@media(prefers - reduced - motion: reduce) { : is(.event - card, .profile - card, .division - grid article, .impact - grid article, .principles > div, .gallery article, .president - message, .contact - item, .resource - card):hover { transform: none; } }

/* ---------- Core values: hung from a site beam ---------- */
.values - grid { row - gap: 22px; column - gap: 16px; padding - top: 6px; }
.hang { position: relative; padding - top: 44px; }
/* the beam: a safety-striped steel section, one piece per card so it reads as a continuous run */
.hang::before { content: ""; position: absolute; top: 0; left: -8px; right: -8px; height: 11px; border - radius: 2px; background: repeating - linear - gradient(-45deg, var(--yellow) 0 9px, #12331b 9px 18px); box - shadow: 0 2px 0 rgba(2, 35, 12, .25), 0 8px 14px rgba(2, 35, 12, .12); }
.rope { position: absolute; top: 9px; width: 5px; height: 40px; border - radius: 3px; background: repeating - linear - gradient(-35deg, #c9a15a 0 3px, #8a6330 3px 6px); box - shadow: 0 0 0 1px rgba(60, 38, 10, .35); }
.pin - left.rope { left: 25px; }
.pin - right.rope { right: 25px; }
.value - card { position: relative; padding: 26px 26px 24px; border: 1px solid rgba(5, 79, 28, .12); border - radius: 16px; background: var(--white); box - shadow: 0 1px 2px rgba(2, 35, 12, .05), 0 14px 30px rgba(2, 35, 12, .08); animation: hang - sway 5.5s ease -in -out var(--d, 0s) infinite alternate; }
.pin - left.value - card { transform - origin: 27px 0; --rest: 1.6deg; }
.pin - right.value - card { transform - origin: calc(100 % - 27px) 0; --rest: -1.6deg; }
/* the bolt the rope is tied to */
.value - card::before { content: ""; position: absolute; top: -6px; width: 13px; height: 13px; border - radius: 50 %; background: radial - gradient(circle at 35 % 30 %, #ffe27a, var(--yellow) 55 %, #b58f00); box - shadow: 0 0 0 2px #12331b, 0 2px 4px rgba(0, 0, 0, .35); z - index: 1; }
.pin - left.value - card::before { left: 21px; }
.pin - right.value - card::before { right: 21px; }
.value - card strong { margin - bottom: 8px; color: var(--green); font - size: 17px; }
.value - card p { margin: 0; color: var(--muted); font - size: 14px; line - height: 1.55; }
.hang: hover.value - card, .hang: focus - within.value - card { animation: hang - swing 1.9s cubic - bezier(.25, .6, .3, 1) both; box - shadow: 0 2px 4px rgba(2, 35, 12, .06), 0 26px 46px rgba(2, 35, 12, .16); }
@keyframes hang - sway { from { transform: rotate(calc(var(--rest) - .5deg)); } to { transform: rotate(calc(var(--rest) + .5deg)); } }
/* a damped swing: kicked far out, then settling back, like a load on a hanger */
@keyframes hang - swing {
  0 % { transform: rotate(var(--rest));
}
18 % { transform: rotate(calc(var(--rest) * -1 - 5.5deg * var(--dir, 1))); }
40 % { transform: rotate(calc(var(--rest) + 3.5deg * var(--dir, 1))); }
62 % { transform: rotate(calc(var(--rest) * -1 - 1.8deg * var(--dir, 1))); }
82 % { transform: rotate(calc(var(--rest) + .8deg * var(--dir, 1))); }
100 % { transform: rotate(var(--rest)); }
}
.pin - left { --dir: -1; }
.pin - right { --dir: 1; }
@media(max - width: 760px) { .values - grid { row - gap: 16px; } .hang::before { left: 0; right: 0; } }
@media(prefers - reduced - motion: reduce) { .value - card, .hang: hover.value - card { animation: none; transform: rotate(var(--rest)); } }

/* ---------- Site-wide construction motif: striped beams, rope, bolts, blueprint grid ---------- */
:root { --stripe: repeating - linear - gradient(-45deg, var(--yellow) 0 9px, #12331b 9px 18px); --grid: linear - gradient(rgba(255, 255, 255, .045) 1px, transparent 1px) 0 0 / 28px 28px, linear - gradient(90deg, rgba(255, 255, 255, .045) 1px, transparent 1px) 0 0 / 28px 28px; }
.bolt, .impact - grid article:: after, .division - grid article:: after, .profile - card::after { content: ""; position: absolute; width: 11px; height: 11px; border - radius: 50 %; background: radial - gradient(circle at 35 % 30 %, #ffe27a, var(--yellow) 55 %, #b58f00); box - shadow: 0 0 0 2px #12331b; }
.impact - grid article, .division - grid article, .profile - card { position: relative; }
.impact - grid article:: after, .division - grid article:: after, .profile - card::after { top: 16px; right: 16px; }
/* call-to-action band: blueprint grid */
.cta - band { position: relative; overflow: hidden; background: linear - gradient(90deg, rgba(3, 47, 18, .94) 0 %, rgba(4, 60, 21, .8) 42 %, rgba(5, 79, 28, .18) 100 %), var(--cta - photo) center 36 % / cover, var(--green); }
.cta - band > * { position: relative; }

  .form, .contact - grid aside { position: relative; overflow: hidden; }
/* footer */
footer { position: relative; background: var(--grid), #032f12; }
.social - links a { position: relative; border - radius: 50 %; border: 2px solid rgba(255, 214, 0, .55); background: rgba(255, 255, 255, .04); }
.social - links a::after { content: ""; position: absolute; inset: -6px; border - radius: 50 %; border: 1px dashed rgba(255, 255, 255, .14); }
.social - links a:hover { transform: rotate(-12deg) scale(1.08); }
.footer - bottom { position: relative; }
/* newsletter sign-up: a plain panel */
.footer - signup { padding: 28px 28px 26px; border: 1px solid rgba(255, 255, 255, .14); border - radius: 16px; background: rgba(255, 255, 255, .06); }
.footer - signup h3 { margin: 10px 0 20px; }
@media(max - width: 1100px) { .footer - signup { margin - top: 30px; } }


.cta - band { min - height: 470px; padding: 96px 72px; justify - content: center; align - items: flex - start; text - align: left; }
.cta - band h2 { max - width: 560px; font - size: clamp(36px, 4.4vw, 58px); line - height: 1.05; }
.cta - band p { max - width: 480px; font - size: 18px; }
.cta - actions { justify - content: flex - start; }
@media(max - width: 760px) {
  .cta - band { min - height: 0; padding: 64px 26px 56px; background: linear - gradient(180deg, rgba(3, 47, 18, .55) 0 %, rgba(3, 47, 18, .9) 70 %), var(--cta - photo) center top / cover, var(--green); }
  .cta - band h2 { padding - top: 150px; }
}

/* ---------- Student resources ---------- */
.level - picker, .semester - toggle { display: flex; flex - wrap: wrap; gap: 8px; }
.level - picker button, .semester - toggle button { padding: 10px 18px; border: 1px solid rgba(5, 79, 28, .18); border - radius: 999px; background: var(--white); color: var(--green); font: 600 14px / 1 "DM Sans", sans - serif; cursor: pointer; transition: background .2s, color .2s, transform .2s; }
.level - picker button: hover, .semester - toggle button:hover { transform: translateY(-2px); }
.level - picker button.active, .semester - toggle button.active { background: var(--green); border - color: var(--green); color: var(--white); }
.courses - controls { display: flex; flex - wrap: wrap; gap: 14px 28px; align - items: center; justify - content: space - between; }
.timetable { margin - top: 28px; display: grid; grid - template - columns: repeat(5, minmax(0, 1fr)); gap: 14px; align - items: start; }
.tt - day { padding: 16px 14px 14px; border: 1px solid rgba(5, 79, 28, .1); border - radius: 18px; background: var(--white); box - shadow: 0 10px 26px rgba(2, 35, 12, .05); }
.tt - day.today { border - color: var(--green); box - shadow: 0 14px 34px rgba(5, 79, 28, .16); }
.tt - day h3 { display: flex; align - items: center; justify - content: space - between; margin: 0 0 12px; font - size: 16px; color: var(--green); }
.tt - today { padding: 4px 9px; border - radius: 999px; background: var(--yellow); color: #14231a; font: 700 11px / 1 "DM Sans", sans - serif; }
.tt - empty { margin: 0; color: var(--muted); font - size: 14px; }
.tt - class { display: grid; gap: 3px; margin- bottom: 8px; padding: 11px 12px; border - left: 4px solid var(--yellow); border - radius: 4px 12px 12px 4px; background: var(--green - soft); }
.tt - class strong { font- size: 15px; color: var(--green); }
.tt - time { font - size: 13px; color: #14231a; }
.tt - venue { font - size: 12px; color: var(--muted); }
.tt - note { margin: 18px 0 0; color: var(--muted); font - size: 14px; }
.elibrary { display: flex; align - items: center; gap: 28px; padding: 36px 40px; border: 1px solid rgba(5, 79, 28, .1); border - radius: 22px; background: var(--white); box - shadow: 0 16px 40px rgba(2, 35, 12, .07); }
.elibrary h2 { margin: 0 0 6px; font - size: 28px; }
.elibrary p { margin: 0; color: var(--muted); max - width: 560px; }
.elibrary > div: nth - child(2) { flex: 1; }
.elibrary - icon { flex: none; display: grid; place - items: center; width: 84px; height: 84px; border - radius: 50 %; background: var(--green - soft); }
.orientation - grid { display: grid; grid - template - columns: repeat(5, minmax(0, 1fr)); gap: 16px; }
.orientation - card { display: grid; justify - items: center; gap: 10px; padding: 26px 14px 22px; border: 1px solid rgba(5, 79, 28, .1); border - radius: 18px; background: var(--white); text - align: center; box - shadow: 0 10px 26px rgba(2, 35, 12, .05); }
.orientation - card.mine { border - color: var(--green); }
.orientation - card h3 { margin: 0; font - size: 18px; color: var(--green); }
.orientation - play { display: grid; place - items: center; width: 54px; height: 54px; border - radius: 50 %; background: var(--green); color: var(--yellow); }
.soon - chip { display: inline - block; padding: 6px 12px; border - radius: 999px; background: #fff4c2; color: #6b5200; font: 600 12px / 1 "DM Sans", sans - serif; }
.soon - card { display: flex; align - items: center; gap: 22px; margin - top: 24px; padding: 30px 34px; border: 1.5px dashed rgba(5, 79, 28, .3); border - radius: 20px; background: var(--white); color: var(--green); }
.soon - card svg { flex: none; }
.soon - card h3 { margin: 0 0 4px; font - size: 20px; }
.soon - card p { margin: 0; color: var(--muted); }
.calendar - list { margin - top: 24px; display: grid; gap: 10px; }
.calendar - list > div { display: flex; justify - content: space - between; gap: 16px; padding: 16px 22px; border - radius: 14px; background: var(--white); }
.course - grid { margin - top: 26px; display: grid; grid - template - columns: repeat(auto - fill, minmax(210px, 1fr)); gap: 14px; }
.course - card { display: grid; gap: 10px; justify - items: start; padding: 20px 22px; border: 1px solid rgba(5, 79, 28, .1); border - radius: 16px; background: var(--white); box - shadow: 0 8px 22px rgba(2, 35, 12, .05); }
.course - card strong { font - size: 19px; color: var(--green); }
.link - grid { margin - top: 26px; display: grid; grid - template - columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.link - card { display: flex; align - items: center; justify - content: space - between; gap: 18px; padding: 24px 28px; border: 1px solid rgba(5, 79, 28, .1); border - radius: 18px; background: var(--white); color: var(--green); text - decoration: none; box - shadow: 0 10px 26px rgba(2, 35, 12, .05); transition: transform .25s, box - shadow .25s; }
.link - card:hover { transform: translateY(-4px); box - shadow: 0 20px 40px rgba(2, 35, 12, .12); }
.link - card strong { display: block; font - size: 18px; }
.link - card small { display: block; margin - top: 4px; color: var(--muted); font - size: 14px; }
.next - grid { margin - top: 26px; display: grid; grid - template - columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.next - card { display: grid; gap: 8px; align - content: start; justify - items: start; padding: 24px; border: 1.5px dashed rgba(5, 79, 28, .28); border - radius: 18px; background: var(--white); }
.next - card h3 { margin: 0; font - size: 18px; color: var(--green); }
.next - card p { margin: 0 0 6px; color: var(--muted); font - size: 14px; }
.next - cta { margin - top: 28px; }
.faq - list { margin: 26px auto 0; display: grid; gap: 12px; max - width: 860px; }
.faq - list details { border: 1px solid rgba(5, 79, 28, .1); border - radius: 16px; background: var(--white); }
.faq - list summary { display: flex; align - items: center; justify - content: space - between; gap: 16px; padding: 20px 24px; color: var(--green); font: 600 17px / 1.3 "Manrope", sans - serif; cursor: pointer; list - style: none; }
.faq - list summary:: -webkit - details - marker { display: none; }
.faq - list summary svg { flex: none; transition: transform .25s; }
.faq - list details[open] summary svg { transform: rotate(180deg); }
.faq - list details p { margin: 0; padding: 0 24px 22px; color: var(--muted); }
@media(max - width: 1100px) {
  .timetable { grid - template - columns: repeat(2, minmax(0, 1fr)); }
  .orientation - grid { grid - template - columns: repeat(3, minmax(0, 1fr)); }
  .next - grid { grid - template - columns: repeat(2, minmax(0, 1fr)); }
}
@media(max - width: 760px) {
  .timetable, .link - grid { grid - template - columns: 1fr; }
  .orientation - grid { grid - template - columns: repeat(2, minmax(0, 1fr)); }
  .elibrary { flex - direction: column; align - items: flex - start; padding: 28px 24px; }
  .soon - card { flex - direction: column; align - items: flex - start; padding: 24px; }
  .next - grid { grid - template - columns: 1fr; }
  .level - picker button, .semester - toggle button { padding: 10px 14px; }
}
.faq - list.faq - link { margin: 0 24px 22px; }

/* ---------- Resources: a hub of title-only cards ---------- */
.resource - grid { display: grid; grid - template - columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
.resource - card { position: relative; display: flex; flex - direction: column; align - items: flex - start; justify - content: space - between; gap: 34px; min - height: 210px; padding: 30px 28px 26px; border: 1px solid rgba(5, 79, 28, .1); border - radius: 22px; background: var(--white); box - shadow: 0 1px 2px rgba(2, 35, 12, .04), 0 14px 34px rgba(2, 35, 12, .06); color: var(--green); text - align: left; cursor: pointer; transition: transform .3s cubic - bezier(.2, .7, .2, 1), box - shadow .3s ease, border - color .3s ease; }
.resource - card: hover, .resource - card: focus - visible { border - color: rgba(5, 79, 28, .28); box - shadow: 0 24px 50px rgba(2, 35, 12, .14); }
.resource - title { font: 700 21px / 1.2 "Manrope", sans - serif; }
.resource - card > svg: last - child { align - self: flex - end; width: 38px; height: 38px; margin: -30px 0 0; padding: 9px; box - sizing: border - box; border - radius: 50 %; background: var(--green - soft); transition: transform .25s, background .25s; }
.resource - card: hover > svg: last - child { transform: translateX(4px); background: var(--yellow); }
.resource - back { display: inline - flex; align - items: center; gap: 8px; margin - bottom: 26px; padding: 10px 16px 10px 12px; border: 1px solid rgba(5, 79, 28, .16); border - radius: 999px; background: var(--white); color: var(--green); font: 600 14px / 1 "DM Sans", sans - serif; cursor: pointer; transition: transform .2s, background .2s; }
.resource - back svg { transform: rotate(180deg); }
.resource - back:hover { transform: translateX(-3px); background: var(--green - soft); }
@media(max - width: 1100px) { .resource - grid { grid - template - columns: repeat(3, minmax(0, 1fr)); } }
@media(max - width: 760px) {
  .resource - grid { grid - template - columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .resource - card { min - height: 170px; padding: 22px 18px 18px; gap: 22px; }
  .resource - title { font - size: 17px; }
}

/* ---------- Flat cards: no borders, shadows or bolts (core values keep their hanging look) ---------- */
.impact - grid article:: after, .division - grid article:: after, .profile - card::after { content: none; }
: is(.event - card, .profile - card, .division - grid article, .impact - grid article, .principles > div, .form, .tt - day, .elibrary, .orientation - card, .course - card, .link - card, .resource - card, .faq - list details, .calendar - list > div): is(*, : hover, : focus - visible) { border - color: transparent; box - shadow: none; }
.section.soft : is(.event - card, .profile - card, .division - grid article, .impact - grid article) { border - color: transparent; }

/* resources hub: square cards, smaller icons, equal sizes */
.resource - card { aspect - ratio: 1 / 1; min - height: 0; justify - content: space - between; gap: 12px; }
.resource - card > svg: first - child { width: 42px; height: 42px; }
.resource - card > svg: last - child { width: 34px; height: 34px; padding: 8px; margin: 0; }
.resource - card { position: relative; }
@media(max - width: 760px) {
  .resource - grid { grid - template - columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .resource - card { flex - direction: column; align - items: flex - start; padding: 18px 16px 16px; gap: 10px; }
  .resource - card > svg: first - child { width: 34px; height: 34px; flex: none; }
  .resource - title { flex: none; font - size: 16px; line - height: 1.2; }
  .resource - card > svg: last - child { align - self: flex - end; width: 30px; height: 30px; padding: 7px; flex: none; }
}

/* CTA band spans the full screen width */
.cta - band { max - width: none; width: 100 %; margin: 20px 0 0; border - radius: 0; padding - left: max(72px, calc((100vw - 1160px) / 2)); padding - right: max(72px, calc((100vw - 1160px) / 2)); }
@media(max - width: 760px) { .cta - band { margin: 0; padding - left: 26px; padding - right: 26px; } }
.impact - grid article { background: var(--white); }
.resource - card { justify - content: flex - start; }
.resource - card > svg: last - child { margin - top: auto; }

/* ---------- Resources cards: compact, icon top / title bottom; bare arrows everywhere ---------- */
.resource - card { aspect - ratio: auto; min - height: 168px; justify - content: space - between; padding: 22px 22px 20px; gap: 12px; }
.resource - card > svg: first - child { width: 34px; height: 34px; flex: none; }
.resource - title { margin - top: auto; font - size: 18px; line - height: 1.2; }
.resource - card > svg: last - child, .resource - card: hover > svg: last - child { position: absolute; top: 22px; right: 20px; width: 20px; height: 20px; margin: 0; padding: 0; border - radius: 0; background: none; transform: none; color: var(--green); }
.event - card.text - link svg, .division - grid.text - link svg, .event - card: hover.text - link svg, .division - grid article: hover.text - link svg { width: 18px; height: 18px; padding: 0; border - radius: 0; background: none; transform: none; color: var(--green); }
@media(max - width: 760px) {
  .resource - grid { gap: 12px; }
  .resource - card { min - height: 142px; padding: 16px 16px 15px; }
  .resource - card > svg: first - child { width: 30px; height: 30px; }
  .resource - title { margin - top: auto; font - size: 15.5px; }
  .resource - card > svg: last - child, .resource - card: hover > svg: last - child { top: 16px; right: 14px; width: 18px; height: 18px; padding: 0; }
}
/* titles all start on the same line, whether they wrap or not */
.resource - title { min - height: 2.4em; display: block; }

/* course outlines + calendar */
.calendar - note { margin: 18px 0 0; color: var(--muted); font - size: 13px; }
.calendar - list > div strong { font - weight: 600; }
.calendar - list > div span { color: var(--green); font - weight: 600; text - align: right; }
.course - grid { align - items: start; }
.course - card { box - shadow: none; }
.course - card.course - title { color: var(--ink); font - size: 14px; line - height: 1.35; }
.course - card.has - outline { padding: 0; }
.course - card.has - outline > summary { display: grid; gap: 8px; justify - items: start; padding: 20px 22px; cursor: pointer; list - style: none; }
.course - card.has - outline > summary:: -webkit - details - marker { display: none; }
.course - more { color: var(--green); font - size: 13px; font - weight: 700; }
.course - more::after { content: " +"; }
.course - card[open].course - more::after { content: " −"; }
.course - card[open] { grid - column: 1 / -1; }
.course - outline { padding: 0 22px 22px; border - top: 1px solid rgba(5, 79, 28, .08); }
.course - outline h4 { margin: 20px 0 8px; color: var(--green); font - size: 13px; letter - spacing: .06em; text - transform: uppercase; }
.course - outline ul { margin: 0; padding - left: 18px; display: grid; gap: 6px; color: var(--ink); line - height: 1.55; font - size: 15px; }
.course - outline - meta { margin: 16px 0 0; color: var(--muted); font - size: 14px; }
.course - outline - chips { margin: 0; display: flex; flex - wrap: wrap; gap: 8px; }
.course - outline - chips span { display: inline - block; padding: 6px 12px; border - radius: 999px; background: var(--green - soft); color: var(--green); font - size: 13px; font - weight: 600; }
@media(max - width: 760px) { .calendar - list > div { flex - direction: column; gap: 4px; } .calendar - list > div span { text - align: left; } }
.course - outline - links { display: flex; flex - wrap: wrap; gap: 8px; margin: 0 0 14px; }
.course - card > .outline - links { margin: 6px 0 0; }
.course - outline - links a { display: inline - block; padding: 8px 14px; border - radius: 999px; background: var(--green); color: var(--white); font: 600 13px / 1 "DM Sans", sans - serif; text - decoration: none; }
.resource - title { min - height: 0; }

/* back buttons: no container */
.event - back, .event - back:hover { padding: 6px 0; border: 0; border - radius: 0; background: none; box - shadow: none; backdrop - filter: none; }
.resource - back, .resource - back:hover { padding: 6px 0; border: 0; border - radius: 0; background: none; box - shadow: none; }
.event - hero: not(.bridge).event - back, .event - hero: not(.bridge).event - back:hover { color: #fff; }

/* ---------- Gallery albums ---------- */
.gallery - open { position: absolute; inset: 0; width: 100 %; padding: 0; border: 0; background: none; text - align: left; cursor: pointer; }
.gallery - open > div { position: absolute; inset: auto 0 0; padding: 22px; display: flex; align - items: end; justify - content: space - between; color: var(--white); background: linear - gradient(transparent, rgba(0, 0, 0, .75)); }
.gallery - open small { font: 600 13px "DM Sans", sans - serif; opacity: .85; }
.album { position: fixed; inset: 0; z - index: 90; overflow - y: auto; background: var(--paper); padding: 0 max(18px, calc((100vw - 1160px) / 2)) 60px; }
.album - bar { position: sticky; top: 0; z - index: 2; display: flex; align - items: center; justify - content: space - between; gap: 16px; padding: 18px 0; background: var(--paper); }
.album - bar h2 { margin: 0; font: 700 clamp(22px, 4vw, 34px) "Manrope"; color: var(--green); }
.album - close { padding: 10px 18px; border: 0; border - radius: 999px; color: var(--white); background: var(--green); font: 700 14px "DM Sans", sans - serif; cursor: pointer; }
.album - grid { display: grid; grid - template - columns: repeat(auto - fill, minmax(230px, 1fr)); gap: 12px; }
.album - grid button { padding: 0; border: 0; border - radius: 12px; overflow: hidden; aspect - ratio: 4 / 3; background: var(--soft); cursor: zoom -in; }
.album - grid img { width: 100 %; height: 100 %; object - fit: cover; transition: transform .4s; }
.album - grid button:hover img { transform: scale(1.05); }
.lightbox { position: fixed; inset: 0; z - index: 95; display: grid; place - items: center; background: rgba(4, 20, 8, .94); }
.lightbox img { max - width: 94vw; max - height: 86vh; object - fit: contain; border - radius: 6px; }
.lb - nav, .lb - close { position: absolute; border: 0; color: #fff; background: none; font - size: 44px; line - height: 1; cursor: pointer; }
.lb - nav { top: 50 %; transform: translateY(-50 %); padding: 10px 16px; }
.lb - nav.prev { left: 6px; } .lb - nav.next { right: 6px; }
.lb - close { top: 10px; right: 18px; font - size: 40px; }
.lb - count { position: absolute; bottom: 16px; left: 0; right: 0; text - align: center; color: #fff; font: 600 14px "DM Sans", sans - serif; opacity: .8; }
@media(max - width: 760px) { .album - grid { grid - template - columns: repeat(2, 1fr); gap: 8px; } }

/* ---------- Contact page ---------- */
.contact - solo { max - width: 760px; margin - left: auto; margin - right: auto; }
.contact - email { margin: 26px 0 0; text - align: center; color: var(--muted); font - size: 15px; }
.contact - email a { color: var(--green); font - weight: 700; text - decoration: underline; text - underline - offset: 3px; }

/* every field the same height, font and look */
.form input, .form textarea, .form select { height: 50px; padding: 0 16px; font: 400 15px / 1.4 "DM Sans", sans - serif; color: var(--ink); background - color: var(--soft); border: 1px solid transparent; border - radius: 10px; box - sizing: border - box; -webkit - appearance: none; appearance: none; }
.form textarea { height: auto; min - height: 140px; padding: 14px 16px; resize: vertical; }
.form input:: placeholder, .form textarea::placeholder { color: #7a8a7e; opacity: 1; }
.form select { padding - right: 44px; cursor: pointer; background - image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23054f1c' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E"); background - repeat: no - repeat; background - position: right 16px center; }
.form select:invalid { color: #7a8a7e; }
.form select option { color: var(--ink); }
.form label { font: 700 13px "DM Sans", sans - serif; }
.form input: focus, .form textarea: focus, .form select:focus { border - color: var(--green); background - color: var(--white); }

/* ---------- Custom dropdown ---------- */
.form.field { margin - bottom: 18px; display: flex; flex - direction: column; gap: 8px; }
.field - label { color: var(--ink); font: 700 13px "DM Sans", sans - serif; }
.field - error { color: #b42318; font: 500 13px "DM Sans", sans - serif; }
.pick { position: relative; }
.pick - trigger { width: 100 %; height: 50px; padding: 0 16px; display: flex; align - items: center; justify - content: space - between; gap: 12px; border: 1px solid transparent; border - radius: 10px; color: var(--ink); background: var(--soft); font: 400 15px "DM Sans", sans - serif; text - align: left; cursor: pointer; transition: border - color .2s, background .2s; }
.pick - trigger.placeholder { color: #7a8a7e; }
.pick - trigger svg { flex: none; color: var(--green); transition: transform .25s; }
.pick.open.pick - trigger, .pick - trigger: focus - visible { border - color: var(--green); background: var(--white); outline: none; }
.pick.open.pick - trigger svg { transform: rotate(180deg); }
.pick.invalid.pick - trigger { border - color: #b42318; }
.pick - list { position: absolute; z - index: 20; top: calc(100 % + 8px); left: 0; right: 0; margin: 0; padding: 8px; list - style: none; border: 1px solid rgba(5, 79, 28, .12); border - radius: 14px; background: var(--white); box - shadow: 0 18px 44px rgba(2, 35, 12, .16); animation: pick -in .16s ease - out; }
.pick - list li { padding: 12px 14px; display: flex; align - items: center; justify - content: space - between; gap: 12px; border - radius: 9px; color: var(--ink); font: 500 15px "DM Sans", sans - serif; cursor: pointer; }
.pick - list li.active { background: var(--soft); }
.pick - list li.selected { color: var(--green); font - weight: 700; }
.pick - list li svg { flex: none; color: var(--green); }
@keyframes pick -in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.form { overflow: visible; }

/* Story cards: show the whole cover image, never cropped */
.post - card.card - image { height: auto; }
.post - card.card - image img { height: auto; display: block; object - fit: contain; }
.post - card.card - image::after { content: none; }
@media(max - width: 760px) { .post - card.card - image { height: auto; } }

/* Album: plain Back like the other pages, no photo count */
.album - bar { justify - content: flex - start; gap: 22px; }
.album - back { display: flex; align - items: center; gap: 8px; padding: 6px 0; border: 0; background: none; color: var(--green); font: 700 13px "DM Sans", sans - serif; cursor: pointer; }
.album - back svg { transform: rotate(180deg); }

/* Gallery: square photo corners, portrait crops keep faces in frame, Instagram embed */
.gallery article, .gallery img, .album - grid button, .album - grid img, .lightbox img, .previous - grid img { border - radius: 0; }
.gallery img, .album - grid img { object - position: center 18 %; }
.album - embed { display: flex; justify - content: center; margin: 0 0 16px; }
.album - embed iframe { width: min(100 %, 420px); height: 560px; border: 0; background: var(--soft); }

/* President's welcome card: tilt only, no zoom or lift */
.president - message:hover { transform: rotate(var(--r)); }

/* Event card with no photo: the animated banner fills the cover */
.card - scene { width: 100 %; height: 100 %; background: var(--paper); }
.card - scene.event - scene { width: 100 %; height: 100 %; }

.event - tagline { margin: 0; color: var(--green); font: 700 clamp(18px, 2.4vw, 24px) / 1.3 "Manrope", sans - serif; letter - spacing: -.02em; }
