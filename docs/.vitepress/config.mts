import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
import { version, products } from '../../package.json'
import sidebar from './sidebar.json'

// Each version has its own navigation and local search index.
const docs = new URL('../', import.meta.url)
const archives = readdirSync(docs)
  .filter(name => /^v\d+\.\d+\.\d+$/.test(name))
  .sort((a,b) => b.localeCompare(a, 'en', {numeric:true}))

function manual(key: string) {
  const prefix = key === 'root' ? '' : '/' + key
  const product = key === 'root' ? version : key.slice(1)
  const studio = (products as Record<string, { studio: string }>)[product]?.studio
  if (!studio) throw new Error(`제품 v${product}의 Studio 버전이 없습니다.`)
  const items: typeof sidebar = key === 'root' ? sidebar :
    JSON.parse(readFileSync(new URL(key + '/sidebar.json', docs), 'utf8'))
  const pages = items.map(group => group.items
    ? {...group, items: group.items.map(item => ({...item, link: prefix + item.link}))}
    : {...group, link: prefix + group.link})
  return {
    label: '한국어',
    themeConfig: {
      manualVersion: product,
      studioVersion: studio,
      nav: [
        {text:'홈',link:prefix+'/'},
        {text:'매뉴얼',link:prefix+'/ko/manual/',activeMatch:'^'+prefix+'/ko/(manual|recipe|blocks|troubleshooting|glossary)(/|$|\\.)'},
        {text:'릴리즈 노트',link:prefix+'/ko/release-notes'}
      ],
      sidebar: { [prefix+'/ko/']: pages }
    }
  }
}

export default defineConfig({
  base: process.env.DOCS_BASE || '/',
  title: 'PLAiF Studio',
  lang: 'ko-KR',
  description: 'PLAiF Studio 사용자 매뉴얼',
  head: [['link', {rel:'icon', href:(process.env.DOCS_BASE || '/')+'logo.png'}]],
  locales: Object.fromEntries(['root', ...archives].map(key => [key, manual(key)])),
  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'PLAiF Technical Docs',
    outline: {label:'이 페이지에서',level:[2,3]},
    docFooter:{prev:'이전 페이지',next:'다음 페이지'},
    sidebarMenuLabel:'목차', returnToTopLabel:'맨 위로',
    darkModeSwitchLabel:'화면 테마',
    search: { provider:'local', options:{ translations:{
      button:{buttonText:'검색',buttonAriaLabel:'문서 검색'},
      modal:{noResultsText:'검색 결과가 없습니다',resetButtonTitle:'검색어 지우기',
        footer:{selectText:'선택',navigateText:'이동',closeText:'닫기'}}
    }}}
  }
})
