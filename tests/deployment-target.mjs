import assert from 'node:assert/strict'
import { build } from 'vite'

const prod = 'pkjvdtvomqzcnfhkqven'
const test = 'abcdefghijklmnopqrst'
const env = process.env
env.CF_PAGES = '1'
env.CF_PAGES_BRANCH = 'staging'
env.TAIKAI_STAGING_TUNNEL_HOST = ''
env.TAIKAI_STAGING_PROJECT_REF = ''
env.TAIKAI_STAGING_PUBLISHABLE_KEY = ''

async function bundle(mode = 'production') {
  const result = await build({ mode, logLevel: 'silent', build: { write: false } })
  return result.output.map(file => file.code || '').join('')
}

await assert.rejects(bundle(), /Preview requires/)
env.TAIKAI_STAGING_PROJECT_REF = prod
env.TAIKAI_STAGING_PUBLISHABLE_KEY = 'sb_publishable_fixture'
await assert.rejects(bundle(), /Preview requires/)
env.TAIKAI_STAGING_PROJECT_REF = test
env.TAIKAI_STAGING_PUBLISHABLE_KEY = 'invalid'
await assert.rejects(bundle(), /Preview requires/)
env.TAIKAI_STAGING_PUBLISHABLE_KEY = 'sb_publishable_fixture'
for (const branch of ['staging', 'feature', '']) {
  env.CF_PAGES_BRANCH = branch
  const code = await bundle()
  assert(code.includes(test + '.supabase.co'))
  assert(!code.includes(prod + '.supabase.co'))
  assert(code.includes('sb_publishable_fixture'))
}
env.CF_PAGES_BRANCH = 'staging'
env.TAIKAI_STAGING_TUNNEL_HOST = 'test-api.example.org'
await assert.rejects(bundle(), /dedicated test-api/)
env.TAIKAI_STAGING_PROJECT_REF = ''
const tunnel = await bundle()
assert(tunnel.includes('https://test-api.example.org'))
assert(!tunnel.includes(prod + '.supabase.co'))
env.TAIKAI_STAGING_TUNNEL_HOST = prod + '.supabase.co'
await assert.rejects(bundle(), /dedicated test-api/)
env.CF_PAGES_BRANCH = 'main'
await assert.rejects(bundle('staging'), /Incompatible/)
await assert.rejects(bundle('mobile'), /Mac only/)
const production = await bundle()
assert(production.includes(prod + '.supabase.co'))
assert(!production.includes('sb_publishable_fixture'))
assert(!production.includes('test-api.example.org'))
env.CF_PAGES = ''
env.CF_PAGES_BRANCH = ''
env.TAIKAI_LOCAL_ANON_KEY = 'sb_publishable_local'
const local = await bundle('rls')
assert(local.includes('127.0.0.1:54321'))
assert(!local.includes(prod + '.supabase.co'))
const mobile = await bundle('mobile')
assert(mobile.includes('window.location.origin'))
assert(!mobile.includes(prod + '.supabase.co'))
assert(!mobile.includes('127.0.0.1:54321'))
console.log('PASS: production, isolated preview, invalid settings and local RLS builds')
