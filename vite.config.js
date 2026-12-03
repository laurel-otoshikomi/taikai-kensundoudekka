import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['TAIKAI_', 'CF_PAGES'])
  const productionRef = 'pkjvdtvomqzcnfhkqven'
  const pages = Boolean(env.CF_PAGES || env.CF_PAGES_BRANCH)
  const preview = pages && env.CF_PAGES_BRANCH !== 'main'
  const staging = preview || mode === 'staging'
  const mobile = mode === 'mobile'
  if (mobile && pages) throw new Error('Mobile preview runs on this Mac only')
  if (pages && (mode === 'rls' || (!preview && staging))) {
    throw new Error('Incompatible Cloudflare branch and build mode')
  }
  let url = `https://${productionRef}.supabase.co`
  let testKey = ''
  const tunnelHost = env.TAIKAI_STAGING_TUNNEL_HOST
  if (staging && tunnelHost) {
    if (env.TAIKAI_STAGING_PROJECT_REF ||
        !/^test-api\.[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(tunnelHost) ||
        tunnelHost.endsWith('.supabase.co')) {
      throw new Error('Set only a dedicated test-api hostname for the staging tunnel')
    }
    url = `https://${tunnelHost}`
    testKey = env.TAIKAI_STAGING_PUBLISHABLE_KEY || ''
    if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(testKey)) {
      throw new Error('Staging tunnel requires a local publishable key')
    }
  } else if (staging) {
    const ref = env.TAIKAI_STAGING_PROJECT_REF
    testKey = env.TAIKAI_STAGING_PUBLISHABLE_KEY || ''
    if (!/^[a-z]{20}$/.test(ref || '') || ref === productionRef ||
        !/^sb_publishable_[A-Za-z0-9_-]+$/.test(testKey)) {
      throw new Error('Preview requires a separate TAIKAI_STAGING_PROJECT_REF and TAIKAI_STAGING_PUBLISHABLE_KEY')
    }
    url = `https://${ref}.supabase.co`
  } else if (mode === 'rls' || mobile) {
    url = 'http://127.0.0.1:54321'
    const localAnonKey = env.TAIKAI_LOCAL_ANON_KEY || ''
    let role
    try {
      role = JSON.parse(Buffer.from(localAnonKey.split('.')[1], 'base64url').toString()).role
    } catch {
      // Publishable keys are not JWTs.
    }
    if (role !== 'anon' && !/^sb_publishable_[A-Za-z0-9_-]+$/.test(localAnonKey)) {
      throw new Error('Set TAIKAI_LOCAL_ANON_KEY to the local Supabase anon or publishable key.')
    }
    testKey = localAnonKey
  }
  return {
    define: {
      __TAIKAI_URL__: mobile ? 'window.location.origin' : JSON.stringify(url),
      __TAIKAI_TEST_KEY__: JSON.stringify(testKey),
      __TAIKAI_TEST_AUTH__: JSON.stringify(staging || mode === 'rls' || mobile)
    },
    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: false,
      hmr: {
        clientPort: 443
      }
    },
    preview: mobile ? {
      host: '127.0.0.1',
      port: 5181,
      strictPort: true,
      headers: { 'Cache-Control': 'no-store' },
      proxy: {
        '^/(rest/v1/(tournaments|players|catches|tournament_members)|auth/v1/(token|logout|user)|realtime/v1/websocket)([?]|$)': {
          target: 'http://127.0.0.1:54321',
          changeOrigin: true,
          ws: true,
          configure(proxy) {
            const strip = request => {
              request.removeHeader('cookie')
              request.removeHeader('cf-access-jwt-assertion')
            }
            proxy.on('proxyReq', strip)
            proxy.on('proxyReqWs', strip)
          }
        }
      }
    } : {
      host: '0.0.0.0',
      port: 4173
    },
    build: {
      outDir: mobile ? 'node_modules/.taikai-mobile' : 'dist',
      assetsDir: 'assets',
      rollupOptions: {
        input: {
          main: './index.html'
        }
      }
    }
  }
})
