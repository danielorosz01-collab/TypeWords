/* Angolút – leckékre épülő angoltanuló app (vanilla JS) */
(function () {
  'use strict'
  const U = window.UNITS
  const $app = document.getElementById('app')
  const KEY = 'angolut-v1'
  const S = Object.assign({ done: {}, xp: 0, streak: 0, last: '' }, JSON.parse(localStorage.getItem(KEY) || '{}'))
  const save = () => localStorage.setItem(KEY, JSON.stringify(S))
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  const pick = (a, n) => shuffle(a).slice(0, n)
  const today = () => new Date().toISOString().slice(0, 10)

  // ---------- hang ----------
  let voice = null
  function loadVoice() {
    const vs = speechSynthesis.getVoices().filter(v => /^en(-|_)/i.test(v.lang))
    voice = vs.find(v => /en-GB/i.test(v.lang) && /natural|google|online/i.test(v.name)) || vs.find(v => /en-US/i.test(v.lang) && /natural|google|online/i.test(v.name)) || vs.find(v => /en-GB/i.test(v.lang)) || vs[0] || null
  }
  if ('speechSynthesis' in window) { loadVoice(); speechSynthesis.onvoiceschanged = loadVoice }
  function say(text, rate) {
    if (!('speechSynthesis' in window)) return
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = voice ? voice.lang : 'en-GB'; if (voice) u.voice = voice
    u.rate = rate || 0.9
    speechSynthesis.speak(u)
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition

  // ---------- válasz ellenőrzés ----------
  const CONTR = { "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "we're": 'we are', "they're": 'they are', "that's": 'that is', "what's": 'what is', "where's": 'where is', "there's": 'there is', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot', "won't": 'will not', "i'd": 'i would', "i'll": 'i will', "you'll": 'you will', "let's": 'let us', "i've": 'i have', "haven't": 'have not', "hasn't": 'has not', "couldn't": 'could not', "how's": 'how is', "who's": 'who is' }
  function norm(s) {
    s = String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/can not/g, 'cannot')
    s = s.replace(/[a-z]+'[a-z]+/g, w => CONTR[w] || w)
    s = s.replace(/[^a-z0-9' ]+/g, ' ').replace(/'/g, '').replace(/\s+/g, ' ').trim()
    return s
  }
  function lev(a, b) {
    const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i])
    for (let j = 1; j <= n; j++) d[0][j] = j
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    return d[m][n]
  }
  // visszaad: 'ok' | 'typo' | 'bad'
  function check(input, answers, loose) {
    const x = norm(input)
    if (!x) return 'bad'
    let best = 99
    for (const a of answers) {
      const y = norm(a)
      if (x === y) return 'ok'
      const wx = x.split(' '), wy = y.split(' ')
      if (loose) {
        let hit = 0; wy.forEach(w => { if (wx.includes(w)) hit++ })
        if (hit / wy.length >= 0.8) return 'ok'
      }
      best = Math.min(best, lev(x, y))
      if (best <= Math.max(1, Math.floor(y.length / 12)) && wx.length === wy.length) return 'typo'
    }
    return 'bad'
  }

  // ---------- leckéből feladatsor ----------
  function allWords() { return U.flatMap(u => u.lessons.filter(l => l.type === 'words').flatMap(l => l.words)) }
  function wordObj(w) { return { en: w[0], hu: w[1], ipa: w[2] || '', ex: w[3] || '', exhu: w[4] || '' } }
  function sentenceSteps(list, mode) {
    // list: [hu, [en...], extraTiles?]
    const st = []
    list.forEach((s, i) => {
      const [hu, ens, extra] = s
      const useBuild = mode === 'build' || (mode === 'mix' && i % 2 === 0)
      if (useBuild) st.push({ k: 'build', hu, answers: ens, extra: extra || [] })
      else st.push({ k: 'write', hu, answers: ens })
    })
    return st
  }
  function buildSteps(lesson) {
    const steps = []
    if (lesson.type === 'words') {
      const ws = lesson.words.map(wordObj)
      const pool = allWords().map(wordObj)
      ws.forEach(w => steps.push({ k: 'intro', w }))
      ws.forEach((w, i) => {
        const dis = pick(pool.filter(p => p.en !== w.en && p.hu !== w.hu), 3)
        if (i % 2 === 0) steps.push({ k: 'choice', title: 'Mit jelent?', prompt: w.en, speak: w.en, opts: shuffle([w.hu, ...dis.map(d => d.hu)]), ans: w.hu })
        else steps.push({ k: 'choice', title: 'Hogy mondod angolul?', prompt: w.hu, opts: shuffle([w.en, ...dis.map(d => d.en)]), ans: w.en, speakOpts: true })
      })
      steps.push({ k: 'match', pairs: pick(ws, Math.min(5, ws.length)) })
      pick(ws, 3).forEach(w => steps.push({ k: 'listen', text: w.en, hu: w.hu }))
      pick(ws, 3).forEach(w => steps.push({ k: 'write', hu: w.hu, answers: [w.en], short: true }))
      if (lesson.sentences) sentenceSteps(lesson.sentences, 'mix').forEach(s => steps.push(s))
    } else if (lesson.type === 'grammar') {
      steps.push({ k: 'explain', html: lesson.html, title: lesson.title })
      lesson.drills.forEach(d => {
        if (d.gap) steps.push({ k: 'choice', title: 'Válaszd ki a helyes alakot', prompt: d.gap, sub: d.hu, opts: shuffle(d.opts), ans: d.opts[0], fill: true })
        else steps.push(...sentenceSteps([d.s], d.mode || 'mix'))
      })
    } else if (lesson.type === 'dialog') {
      steps.push({ k: 'dialog', lesson })
    } else if (lesson.type === 'sentences') {
      sentenceSteps(lesson.sentences, 'mix').forEach(s => steps.push(s))
      lesson.sentences.slice(0, 3).forEach(s => steps.push({ k: 'speak', hu: s[0], answers: s[1] }))
    }
    return steps
  }

  // ---------- útvonal ----------
  const ICON = { words: '🔤', grammar: '📘', dialog: '💬', sentences: '✍️' }
  const TYPE = { words: 'Szavak', grammar: 'Nyelvtan', dialog: 'Szituáció', sentences: 'Mondatalkotás' }
  function flatLessons() { return U.flatMap(u => u.lessons.map(l => ({ u, l }))) }
  function nextLesson() { return flatLessons().find(x => !S.done[x.l.id]) }
  function unlocked(id) {
    const fl = flatLessons(); const i = fl.findIndex(x => x.l.id === id)
    return i === 0 || S.done[id] || S.done[fl[i - 1].l.id]
  }
  function home() {
    const nx = nextLesson()
    const total = flatLessons().length, d = Object.keys(S.done).length
    const streak = S.last === today() || S.last === new Date(Date.now() - 864e5).toISOString().slice(0, 10) ? S.streak : 0
    $app.innerHTML = `
      <div class="top"><div class="brand">Angol<span>út</span></div>
        <div class="stat" title="Napi sorozat">🔥 ${streak}</div><div class="stat" title="Pontok">⭐ ${S.xp}</div></div>
      <div class="wrap">
        <div class="card"><b>Haladás:</b> ${d} / ${total} lecke kész
          <div class="bar" style="margin-top:8px"><i style="width:${(d / total) * 100}%"></i></div>
          ${nx ? `<button class="btn" style="margin-top:14px" data-go="${nx.l.id}">${d ? 'Folytatás' : 'Kezdjük!'}: ${esc(nx.u.title)} – ${TYPE[nx.l.type]}</button>` : '<p>🎉 Minden leckét befejeztél! Hamarosan jön az új anyag.</p>'}
        </div>
        ${U.map((u, ui) => `
          <div class="unit"><div class="num">${ui + 1}. téma · ${esc(u.level)}</div><h2>${esc(u.title)}</h2><p>${esc(u.desc)}</p>
            <div class="lessons">${u.lessons.map(l => {
              const cls = S.done[l.id] ? 'done' : nx && nx.l.id === l.id ? 'next' : unlocked(l.id) ? '' : 'locked'
              return `<button class="lesson ${cls}" data-go="${l.id}" ${cls === 'locked' ? 'disabled' : ''}><span class="ic">${S.done[l.id] ? '✅' : ICON[l.type]}</span><span><div class="t">${TYPE[l.type]}</div><div class="s">${esc(l.title)}</div></span></button>`
            }).join('')}</div></div>`).join('')}
        <p class="hint">A haladásod ebben a böngészőben mentődik. A beszédgyakorláshoz Chrome vagy Edge böngésző és mikrofon kell.
        <br><a href="../">Gépelős szógyakorló (TypeWords) →</a></p>
      </div>`
    $app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => start(b.dataset.go))
  }

  // ---------- lecke futtatás ----------
  let R = null
  function start(id) {
    const x = flatLessons().find(x => x.l.id === id)
    R = { lesson: x.l, unit: x.u, steps: buildSteps(x.l), i: 0, wrong: 0, queue: [], firstTry: 0, scored: 0 }
    step()
  }
  function header() {
    const p = (R.i / (R.steps.length)) * 100
    return `<div class="top"><button class="close" id="x" aria-label="Kilépés">✕</button><div class="bar"><i style="width:${p}%"></i></div></div>`
  }
  function footer(state, title, detail, btn) {
    return `<div class="foot ${state || ''}"><div class="in">${title ? `<div class="fb">${title}</div>` : ''}${detail ? `<div class="fbd">${detail}</div>` : ''}<button class="btn" id="go" ${btn === false ? 'disabled' : ''}>${btn && btn !== true ? btn : 'Ellenőrzés'}</button></div></div>`
  }
  function render(body, foot) {
    $app.innerHTML = header() + `<div class="wrap">${body}</div>` + (foot || '')
    document.getElementById('x').onclick = () => { if (confirm('Biztosan kilépsz? A lecke haladása elvész.')) home() }
  }
  function setFoot(html, onGo) {
    const f = $app.querySelector('.foot'); if (f) f.outerHTML = html; else $app.insertAdjacentHTML('beforeend', html)
    const g = document.getElementById('go'); if (g) g.onclick = onGo
  }
  function result(ok, correctText, extra) {
    if (ok === 'ok' || ok === true) { R.scored++; setFoot(footer('ok', pick(['Szuper!', 'Helyes!', 'Nagyon jó!', 'Ügyes!'], 1)[0], extra || '', 'Tovább'), next) }
    else if (ok === 'typo') { R.scored++; setFoot(footer('ok', 'Majdnem tökéletes!', 'Helyesen: <b>' + esc(correctText) + '</b>', 'Tovább'), next) }
    else { R.wrong++; R.queue.push(R.steps[R.i]); setFoot(footer('bad', 'Nem egészen.', 'Helyes válasz: <b>' + esc(correctText) + '</b>', 'Értem'), next) }
  }
  function next() {
    R.i++
    if (R.i >= R.steps.length && R.queue.length) { R.steps = R.steps.concat(R.queue.map(s => Object.assign({}, s, { retry: true }))); R.queue = [] }
    if (R.i >= R.steps.length) return finish()
    step()
  }
  function step() {
    const s = R.steps[R.i]
    ;({ intro, choice, match, listen, write, build, explain, speak, dialog })[s.k](s)
    window.scrollTo(0, 0)
  }

  function intro(s) {
    const w = s.w
    render(`<div class="q">Új szó</div><div class="card"><div class="word">${esc(w.en)}</div><div class="ipa">${w.ipa ? '/' + esc(w.ipa) + '/' : ''}</div>
      <div class="hu">${esc(w.hu)}</div>
      <div style="margin-top:12px"><button class="speak" id="sp">🔊 Meghallgatom</button> <button class="speak small" id="sl">🐢 Lassan</button></div>
      ${w.ex ? `<div class="ex"><button class="speak small" id="se">🔊</button> ${esc(w.ex)}<div class="h">${esc(w.exhu)}</div></div>` : ''}</div>`,
      footer('', '', '', 'Tovább'))
    say(w.en)
    document.getElementById('sp').onclick = () => say(w.en)
    document.getElementById('sl').onclick = () => say(w.en, 0.6)
    const se = document.getElementById('se'); if (se) se.onclick = () => say(w.ex)
    document.getElementById('go').onclick = () => { R.i++; R.i >= R.steps.length ? finish() : step() }
  }

  function choice(s) {
    let sel = null
    render(`<div class="q">${esc(s.title)}</div><div class="prompt">${s.speak ? `<button class="speak small" id="sp">🔊</button> ` : ''}${esc(s.prompt).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u>')}</div>${s.sub ? `<div class="sub">${esc(s.sub)}</div>` : ''}
      <div class="opts">${s.opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`, footer('', '', '', false))
    if (s.speak) { say(s.speak); document.getElementById('sp').onclick = () => say(s.speak) }
    const bs = [...$app.querySelectorAll('.opt')]
    bs.forEach(b => b.onclick = () => {
      bs.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = s.opts[+b.dataset.i]
      if (s.speakOpts) say(sel)
      document.getElementById('go').disabled = false
    })
    document.getElementById('go').onclick = () => {
      if (sel == null) return
      bs.forEach(b => { b.disabled = true; const o = s.opts[+b.dataset.i]; if (o === s.ans) b.classList.add('right'); else if (o === sel) b.classList.add('wrong') })
      const full = s.fill ? s.prompt.replace('___', s.ans) : s.ans
      if (s.fill) say(full)
      result(sel === s.ans, full)
    }
  }

  function match(s) {
    const L = shuffle(s.pairs), Rr = shuffle(s.pairs)
    let a = null, b = null, left = s.pairs.length, miss = 0
    render(`<div class="q">Párosítsd össze</div><div class="match">
      ${L.map((w, i) => `<button class="opt" data-side="l" data-k="${esc(w.en)}" style="grid-column:1;grid-row:${i + 1}">${esc(w.en)}</button>`).join('')}
      ${Rr.map((w, i) => `<button class="opt" data-side="r" data-k="${esc(w.en)}" style="grid-column:2;grid-row:${i + 1}">${esc(w.hu)}</button>`).join('')}</div>`, footer('', '', '', false))
    $app.querySelectorAll('.match .opt').forEach(btn => btn.onclick = () => {
      if (btn.dataset.side === 'l') { a && a.classList.remove('sel'); a = btn; say(btn.dataset.k) } else { b && b.classList.remove('sel'); b = btn }
      btn.classList.add('sel')
      if (a && b) {
        if (a.dataset.k === b.dataset.k) { [a, b].forEach(x => { x.classList.add('right'); setTimeout(() => x.classList.add('gone'), 250) }); left-- }
        else { miss++; [a, b].forEach(x => { x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong', 'sel'), 500) }) }
        a = b = null
        if (!left) { R.scored++; setFoot(footer('ok', miss ? 'Kész!' : 'Hibátlan!', '', 'Tovább'), next) }
      }
    })
  }

  function listen(s) {
    render(`<div class="q">Írd le, amit hallasz</div>
      <div style="margin-bottom:14px"><button class="speak" id="sp">🔊 Lejátszás</button> <button class="speak small" id="sl">🐢 Lassan</button></div>
      <input type="text" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Írd ide angolul…">`, footer('', '', '', false))
    say(s.text)
    document.getElementById('sp').onclick = () => say(s.text)
    document.getElementById('sl').onclick = () => say(s.text, 0.55)
    textStep([s.text], s.text, s.hu ? '(' + s.hu + ')' : '')
  }

  function write(s) {
    render(`<div class="q">${s.short ? 'Hogy mondod angolul?' : 'Fordítsd le angolra'}</div><div class="prompt">${esc(s.hu)}</div>
      ${s.short ? '<input type="text" id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Írd ide angolul…">' : '<textarea id="in" rows="3" autocapitalize="off" spellcheck="false" placeholder="Írd ide angolul…"></textarea>'}
      <button class="link" id="hint">Segítség kell? Mutasd az első szót</button>`, footer('', '', '', false))
    document.getElementById('hint').onclick = e => { const f = s.answers[0].split(' ')[0]; const i = document.getElementById('in'); if (!i.value) i.value = f + ' '; i.focus(); e.target.remove() }
    textStep(s.answers, s.answers[0])
  }
  function textStep(answers, shown, extra) {
    const inp = document.getElementById('in'), go = document.getElementById('go')
    inp.focus()
    inp.oninput = () => go.disabled = !inp.value.trim()
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!go.disabled) go.click() } }
    go.onclick = () => {
      inp.disabled = true
      const r = check(inp.value, answers)
      say(r === 'bad' ? shown : inp.value && r === 'ok' ? shown : shown)
      result(r, shown, extra)
      setTimeout(() => { const g = document.getElementById('go'); g && g.focus() }, 50)
    }
  }

  function build(s) {
    const words = s.answers[0].replace(/[.,!?]/g, m => m === ',' ? '' : '').split(/\s+/).filter(Boolean)
    const tiles = shuffle(words.concat(s.extra || []))
    const chosen = []
    render(`<div class="q">Rakd ki angolul</div><div class="prompt">${esc(s.hu)}</div>
      <div class="answer" id="ans"></div><div class="tiles" id="tl">${tiles.map((t, i) => `<button class="tile" data-i="${i}">${esc(t)}</button>`).join('')}</div>`, footer('', '', '', false))
    const ans = document.getElementById('ans'), go = document.getElementById('go')
    const draw = () => { ans.innerHTML = chosen.map((i, p) => `<button class="tile" data-p="${p}">${esc(tiles[i])}</button>`).join(''); go.disabled = !chosen.length
      ans.querySelectorAll('.tile').forEach(b => b.onclick = () => { const i = chosen.splice(+b.dataset.p, 1)[0]; $app.querySelector(`#tl [data-i="${i}"]`).classList.remove('used'); draw() }) }
    $app.querySelectorAll('#tl .tile').forEach(b => b.onclick = () => { if (b.classList.contains('used')) return; b.classList.add('used'); chosen.push(+b.dataset.i); say(tiles[+b.dataset.i]); draw() })
    go.onclick = () => {
      const txt = chosen.map(i => tiles[i]).join(' ')
      const r = check(txt, s.answers) === 'ok' ? 'ok' : 'bad'
      say(s.answers[0]); $app.querySelectorAll('.tile').forEach(b => b.disabled = true)
      result(r, s.answers[0])
    }
  }

  function explain(s) {
    render(`<div class="q">Nyelvtan</div><div class="card gram"><h2 style="margin-top:0">${esc(s.title)}</h2>${s.html}</div>`, footer('', '', '', 'Értem, gyakoroljunk!'))
    $app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say))
    document.getElementById('go').onclick = () => { R.i++; step() }
  }

  // beszéd: mikrofon vagy gépelés
  function speakInput(answers, onDone, opts) {
    opts = opts || {}
    const box = document.getElementById('spk')
    const canMic = !!SR
    box.innerHTML = `${canMic ? '<button class="mic" id="mic">🎤 Nyomd meg és mondd ki angolul</button><div class="heard" id="heard"></div>' : '<div class="hint">Ebben a böngészőben nincs beszédfelismerés (Chrome vagy Edge kell), ezért most gépeld be.</div>'}
      <div id="typebox" style="${canMic ? 'display:none' : ''}"><textarea id="in" rows="2" autocapitalize="off" spellcheck="false" placeholder="Írd ide angolul…"></textarea></div>
      ${canMic ? '<button class="link" id="totype">Most nem tudok beszélni, inkább begépelem</button>' : ''}`
    const go = document.getElementById('go')
    let heard = ''
    const evalIt = (txt, spoken) => {
      const r = check(txt, answers, spoken)
      onDone(r, txt)
    }
    if (canMic) {
      const mic = document.getElementById('mic'), h = document.getElementById('heard')
      let rec = null
      mic.onclick = () => {
        if (rec) { rec.stop(); return }
        rec = new SR(); rec.lang = 'en-US'; rec.interimResults = true; rec.maxAlternatives = 3
        mic.classList.add('on'); mic.textContent = '● Hallgatlak… (koppints, ha kész)'
        rec.onresult = e => {
          const res = e.results[e.results.length - 1]
          heard = [...e.results].map(r => r[0].transcript).join(' ')
          h.textContent = '„' + heard + '”'
          if (res.isFinal) {
            const alts = [...res].map(a => a.transcript)
            const okAlt = alts.find(a => check(a, answers, true) === 'ok')
            if (okAlt) heard = okAlt
          }
          go.disabled = !heard
        }
        rec.onerror = ev => { h.textContent = ev.error === 'not-allowed' ? 'Nincs engedélyezve a mikrofon. Engedélyezd a böngészőben, vagy gépeld be.' : 'Nem hallottalak jól, próbáld újra.' }
        rec.onend = () => { rec = null; mic.classList.remove('on'); mic.textContent = heard ? '🎤 Újra mondom' : '🎤 Nyomd meg és mondd ki angolul' }
        rec.start()
      }
      document.getElementById('totype').onclick = e => { document.getElementById('typebox').style.display = ''; mic.style.display = 'none'; h.style.display = 'none'; e.target.remove(); const i = document.getElementById('in'); i.focus(); i.oninput = () => go.disabled = !i.value.trim() }
    } else { const i = document.getElementById('in'); i.oninput = () => go.disabled = !i.value.trim() }
    go.onclick = () => {
      const i = document.getElementById('in')
      if (i && i.offsetParent !== null && i.value.trim()) evalIt(i.value, false)
      else if (heard) evalIt(heard, true)
    }
  }

  function speak(s) {
    render(`<div class="q">Mondd ki angolul</div><div class="prompt">${esc(s.hu)}</div><div id="spk"></div>`, footer('', '', '', false))
    speakInput(s.answers, r => { say(s.answers[0]); result(r, s.answers[0]) })
  }

  function dialog(s) {
    const L = s.lesson, lines = L.lines
    let li = 0
    render(`<div class="q">Szituáció</div><div class="card"><b>${esc(L.title)}</b><div class="hint" style="margin-top:4px">${esc(L.scene)}</div></div><div class="chat" id="chat"></div><div id="dlg"></div>`, footer('', '', '', false))
    const chat = document.getElementById('chat')
    const add = (cls, en, hu) => { chat.insertAdjacentHTML('beforeend', `<div class="bub ${cls}">${esc(en)}${hu ? `<small>${esc(hu)}</small>` : ''}</div>`) }
    function nextLine() {
      if (li >= lines.length) { R.scored++; setFoot(footer('ok', 'Végigcsináltad a beszélgetést!', '', 'Tovább'), next); return }
      const ln = lines[li]
      if (ln.them) {
        add('them', ln.them, ln.hu); say(ln.them); li++
        document.getElementById('dlg').innerHTML = `<button class="speak small" id="rep">🔊 Újra</button>`
        document.getElementById('rep').onclick = () => say(ln.them)
        setTimeout(nextLine, Math.min(2600, 900 + ln.them.length * 45))
      } else {
        document.getElementById('dlg').innerHTML = `<div class="card" style="margin:6px 0"><div class="hint" style="margin:0">Te jössz. Mondd angolul:</div><div style="font-weight:700;font-size:18px;margin-top:4px">${esc(ln.hu)}</div></div><div id="spk"></div>`
        setFoot(footer('', '', '', false))
        speakInput(ln.me, (r, txt) => {
          document.getElementById('dlg').innerHTML = ''
          add('me', r === 'bad' ? ln.me[0] : ln.me[0], r === 'bad' ? 'Helyesen így mondjuk' : '')
          if (r === 'bad') { R.wrong++; setFoot(footer('bad', 'Nem egészen.', 'Ezt mondhatod: <b>' + esc(ln.me[0]) + '</b>', 'Tovább a beszélgetésben'), () => { setFoot(footer('', '', '', false)); li++; nextLine() }) }
          else { setFoot(footer('ok', r === 'typo' ? 'Majdnem tökéletes!' : 'Szuper!', '', 'Tovább a beszélgetésben'), () => { setFoot(footer('', '', '', false)); li++; nextLine() }) }
          say(ln.me[0])
        })
      }
      window.scrollTo(0, document.body.scrollHeight)
    }
    nextLine()
  }

  function finish() {
    const first = !S.done[R.lesson.id]
    const gained = 10 + Math.max(0, 10 - R.wrong * 2)
    S.done[R.lesson.id] = true; S.xp += gained
    const t = today(), y = new Date(Date.now() - 864e5).toISOString().slice(0, 10)
    if (S.last !== t) { S.streak = S.last === y ? S.streak + 1 : 1; S.last = t }
    save()
    $app.innerHTML = `<div class="wrap end"><div class="big">${R.wrong ? '💪' : '🏆'}</div><h1>Lecke kész!</h1>
      <p>${esc(R.unit.title)} – ${TYPE[R.lesson.type]}</p>
      <div><span class="pill">⭐ +${gained} pont</span><span class="pill">🔥 ${S.streak} napos sorozat</span><span class="pill">${R.wrong ? '❌ ' + R.wrong + ' hiba' : '✅ Hibátlan'}</span></div>
      <button class="btn" id="go" style="margin-top:30px">Tovább</button></div>`
    document.getElementById('go').onclick = home
  }

  window.__dbg = () => R
  home()
})()
