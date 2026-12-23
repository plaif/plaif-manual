// Freeze the working manual before beginning edits for the next version.
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const input = process.argv[2] ?? ''
const next = /^\d+\.\d+$/.test(input) ? input + '.0' : input
const studio = process.argv[3]
const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const manifest = JSON.parse(readFileSync('package.json','utf8'))
const current = manifest.version
const prefix = 'v' + current
const target = join('docs',prefix)
if (!semver.test(manifest.products?.[current]?.studio)) {
  throw Error(`제품 v${current}의 Studio 버전을 확인하세요.`)
}
if (!semver.test(studio)) {
  throw Error('제품 버전 뒤에 Studio 버전을 X.Y.Z 형식으로 입력하세요.')
}
if (!semver.test(next) ||
    next.localeCompare(current,'en',{numeric:true}) <= 0) {
  throw Error('현재 버전보다 높은 X.Y 또는 X.Y.Z 형식의 버전을 입력하세요.')
}
if (existsSync(target) || existsSync(join('docs/public',prefix))) {
  throw Error('이미 보존한 버전입니다. 기존 파일을 확인하세요.')
}

cpSync('docs/ko',join(target,'ko'),{recursive:true})
cpSync('docs/public/images',join('docs/public',prefix,'images'),{recursive:true})
cpSync('docs/.vitepress/sidebar.json',join(target,'sidebar.json'))
const home = readFileSync('docs/index.md','utf8')
writeFileSync(join(target,'index.md'),home.replace("from './.vitepress/", "from '../.vitepress/"))
for (const path of readdirSync(join(target,'ko'),{recursive:true})) {
  if (!path.endsWith('.md')) continue
  const file = join(target,'ko',path)
  const source = readFileSync(file,'utf8')
  writeFileSync(file,source.replaceAll('](/ko/', '](/'+prefix+'/ko/')
    .replaceAll("withBase('/ko/", "withBase('/"+prefix+"/ko/")
    .replaceAll('src="/images/', 'src="/'+prefix+'/images/'))
}
manifest.version = next
manifest.products[next] = { ...manifest.products[next], studio }
writeFileSync('package.json', JSON.stringify(manifest,null,2)+'\n')
