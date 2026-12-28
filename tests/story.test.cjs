// Tarayıcı arayüzünü başlatmadan oyunun kendi hikâye kodunu çalıştırır.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8')
const source = html.match(/<script>([\s\S]*?)function art\(/)
assert.ok(source, 'Hikâye kodu bulunamadı')
const { stages, ending, state, resolve, delta } = vm.runInNewContext(
  source[1] + '\n;({stages, ending, state, resolve, delta})'
)
assert.equal(stages.length, 10)
let completed = 0

function checkText(template, history) {
  const text = resolve(template, history)
  assert.ok(text.trim())
  assert.doesNotMatch(text, /\[\[|\]\]|undefined/)
}

function explore(history) {
  const { team, ammo } = state(history)
  assert.equal(team[0], 'John')
  assert.ok(team.length <= 6)
  assert.equal(team.length, new Set(team).size)
  assert.ok(Number.isInteger(ammo) && ammo >= 0 && ammo <= 6)
  if (history.length === stages.length) {
    checkText(ending, history)
    completed++
    return
  }
  const stage = stages[history.length]
  checkText(stage.scene, history)
  assert.equal(stage.cards.length, 2)
  stage.cards.forEach(([label, result], index) => {
    assert.ok(label.trim())
    const next = history.concat(index)
    checkText(result, next)
    assert.ok(state(next).ammo <= ammo)
    assert.ok(Array.isArray(delta(next)))
    explore(next)
  })
}
explore([])
assert.equal(completed, 1024)
assert.equal(state([0]).team.length, 1)
assert.equal(state([1]).team.join(','), 'John,Mara')
assert.equal(state([0, 0, 0, 0, 0]).lost, true)
assert.equal(state([0, 1, 0, 0, 0]).lost, false)
console.log(completed + ' seçim dizisi başarıyla doğrulandı.')
