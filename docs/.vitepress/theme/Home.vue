<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import StudioMark from './StudioMark.vue'

const { localeIndex } = useData()
const manualUrl = (path: string) => withBase((localeIndex.value === 'root' ? '' : '/' + localeIndex.value) + path)
</script>

<template>
  <div class="manual-home">
    <main>
      <section class="intro">
        <div>
          <h1><span>PLAiF Studio</span><br>로봇 작업을 만들고<br>실행하는 방법</h1>
          <a class="start" :href="manualUrl('/ko/manual/getting-started')">시작하기</a>
        </div>
        <StudioMark class="mark" />
      </section>
      <section class="features" aria-label="PLAiF Studio 주요 기능">
        <article>
          <h2>로봇 조작</h2>
          <p>로봇 콘솔에서 팔을 움직이고 원하는 자세를 포즈로 저장해 다음 작업에 다시 쓸 수 있습니다.</p>
        </article>
        <article>
          <h2>레시피 편집</h2>
          <p>이동, 잡기, 대기 같은 동작을 블록으로 연결해 로봇이 수행할 작업 순서를 만듭니다.</p>
        </article>
        <article>
          <h2>실행과 디버그</h2>
          <p>레시피를 실행하면서 진행 상황을 확인하고 디버그 모드에서 블록별로 동작을 점검합니다.</p>
        </article>
      </section>
    </main>
    <footer>PLAiF Studio 사용자 매뉴얼 · 한국어판<br>© PLAiF</footer>
  </div>
</template>

<style scoped>
.manual-home {
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - var(--vp-nav-height));
}
main { width: min(1152px, 100% - 128px); margin: 0 auto 80px; }
.intro {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 64px 0 56px;
}
h1 {
  font-size: clamp(36px, 4.4vw, 56px);
  line-height: 1.16;
  font-weight: 750;
  letter-spacing: -.045em;
}
h1 span { color: #087fc4; font-weight: 800; letter-spacing: -.035em; }
.dark h1 span { color: #42c9fa; }
.start {
  display: inline-block;
  margin-top: 32px;
  padding: 0 22px;
  border-radius: 24px;
  background: var(--vp-c-brand-3);
  color: white;
  font-size: 15px;
  font-weight: 650;
  line-height: 42px;
  transition: background-color .2s;
}
.start:hover { background: #006895; }
.mark { width: min(100%, 336px); justify-self: center; }
.features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
article { padding: 25px; background: var(--vp-c-bg-soft); border-radius: 12px; }
h2 { font-size: 17px; font-weight: 700; }
p { margin-top: 8px; color: var(--vp-c-text-2); font-size: 15px; line-height: 1.65; }
footer {
  margin-top: auto;
  padding: 26px 16px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 14px;
  color: var(--vp-c-text-2);
  text-align: center;
}
@media (max-width: 959px) {
  main { width: calc(100% - 64px); }
  .intro { padding: 44px 0; }
  .mark { width: min(100%, 270px); }
  article { padding: 20px; }
}
@media (max-width: 767px) {
  main { width: calc(100% - 48px); margin-bottom: 48px; }
  .intro { grid-template-columns: 1fr; text-align: center; padding: 24px 0 40px; gap: 16px; }
  .mark { grid-row: 1; width: 180px; }
  h1 { font-size: clamp(29px, 8.5vw, 39px); }
  .start { margin-top: 22px; }
  .features { grid-template-columns: 1fr; gap: 12px; }
}
</style>
