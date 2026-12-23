# PLAiF Technical Docs

PLAiF 제품의 사용법과 버전별 기술 문서를 제공합니다. 현재는 **PLAiF Studio**에서 로봇 작업을 만들고 실행하는 과정을 한국어로 안내합니다.

[매뉴얼 열기](https://plaif.github.io/plaif-manual/) · [전체 목차](docs/ko/manual/index.md) · [문제 해결](docs/ko/troubleshooting/symptoms.md) · [용어집](docs/ko/glossary.md)

## PLAiF Studio 시작하기

| 하려는 작업 | 관련 문서 |
| --- | --- |
| 처음 사용하는 로봇의 구성과 안전 수칙 확인 | [시작하기](docs/ko/manual/getting-started.md) · [안전 수칙](docs/ko/manual/getting-started/safety.md) |
| 레시피를 만들고 블록으로 작업 순서 지정 | [레시피](docs/ko/manual/recipes.md) · [레시피 편집](docs/ko/recipe/structure.md) · [블록 설명](docs/ko/blocks/common.md) |
| 실행 결과 확인과 오류 진단 | [실행과 디버그](docs/ko/manual/execution.md) · [로그](docs/ko/manual/system.md) |
| 외부 설비와 신호 교환 | [모드버스 라이브러리](docs/ko/manual/modbus-library.md) |
| 학습 환경과 트레이닝 세션 구성 | [학습](docs/ko/manual/training.md) |

상단 버전 버튼에서 제품 버전을 선택합니다. 매뉴얼 목차에 해당 제품에 포함된 Studio 버전이 표시됩니다. 제품 v1.1.0에는 PLAiF Studio v1.3.0이 포함됩니다.

## 로컬에서 문서 확인하기

Node.js 24와 pnpm 10을 사용합니다.

```sh
git clone https://github.com/plaif/plaif-manual.git
cd plaif-manual
pnpm install --frozen-lockfile
pnpm dev
```

GitHub Pages의 프로젝트 경로로 빌드하고 미리 보려면 다음 명령을 실행합니다.

```sh
DOCS_BASE=/plaif-manual/ pnpm build
DOCS_BASE=/plaif-manual/ pnpm preview
```

## 문서 수정하기

| 경로 | 내용 |
| --- | --- |
| `docs/ko/` | 현재 버전의 한국어 문서 |
| `docs/public/images/` | 본문에 사용하는 이미지 |
| `docs/.vitepress/sidebar.json` | 장과 절의 순서 및 링크 |
| `docs/index.md`, `docs/.vitepress/theme/` | 홈페이지와 공통 화면 |
| `docs/vX.Y.Z/`, `docs/public/vX.Y.Z/` | 이전 버전의 문서와 이미지 |

공개 저장소에서는 PR과 커밋 내용도 공개됩니다. 예시 데이터로 촬영한 화면을 사용하고 제품 소스, 인증 정보, 원본 PDF, 내부 검토 기록은 제외합니다. `docs/public/` 안의 파일은 본문에서 참조하지 않아도 배포됩니다.

### 제품 버전과 메뉴 운영 원칙

- 모든 소프트웨어 버전과 문서, 이미지, 릴리즈 노트는 제품 버전을 기준으로 관리합니다. 현재 제품 버전은 `package.json`의 `version`으로 정하고, 각 소프트웨어 버전은 `products[제품 버전]`에서 조회합니다. 예를 들어 `products["1.1.0"].studio`는 `"1.3.0"`입니다.
- 제품 버전은 패치가 0이어도 `v1.1.0`처럼 세 자리로 표시합니다. 상단의 제품 버전 선택기를 바꾸면 해당 버전의 문서와 릴리즈 노트가 열립니다.
- 상단 메뉴는 **홈 · 매뉴얼 · 릴리즈 노트**로 구성합니다. **매뉴얼**은 소프트웨어 수와 관계없이 목차로 직접 연결하며 별도의 드롭다운을 두지 않습니다.

### 향후 일본어 지원

일본어(`ja`)는 후속 국제화 대상으로 관리합니다. 한국어와 같은 제품 버전 정보를 공유하고, 언어를 바꿔도 선택한 제품 버전을 유지합니다. 본문과 릴리즈 노트, 목차, 검색, 화면 문구와 이미지의 번역 및 검수를 포함합니다.

### 새 버전 준비하기

같은 버전의 오탈자는 해당 문서에서 수정합니다. 새 버전은 기존 문서를 편집하기 전에 현재 버전을 보존합니다. 첫 번째 인자는 새 제품 버전, 두 번째 인자는 해당 제품의 Studio 버전입니다. 예를 들어 제품 v1.1.0에서 v1.2.0으로 넘어가고 새 Studio 버전이 v1.4.0이라면 다음 명령을 실행합니다.

```sh
pnpm manual:next 1.2.0 1.4.0
```

이 명령은 기존 본문과 목차, 릴리즈 노트를 `docs/v1.1.0/`에, 이미지를 `docs/public/v1.1.0/`에 복사하고 `package.json`의 `version`과 `products`를 갱신합니다.

현재 문서와 `docs/ko/release-notes.md`를 새 제품 버전에 맞게 수정한 뒤 개발 서버를 재시작해 두 버전의 링크와 이미지를 확인합니다. 보존한 디렉터리, 버전 정보, 수정한 문서와 이미지를 한 PR에 포함합니다.

## 변경 검토와 배포

- **main**에는 문서 원본과 VitePress 설정을 보관합니다. 포크에서 작업하고 변경 목적별로 PR을 제출합니다. PR 제목은 병합 후에도 변경 내용을 알아볼 수 있게 한 줄로 작성합니다.
- **gh-pages**에는 자동화가 생성한 정적 사이트를 보관합니다. 직접 편집하면 다음 배포 때 덮어씁니다.

[GitHub Actions](.github/workflows/pages.yml)가 PR의 빌드를 검사합니다. 검토 후 **Squash and merge**로 병합하면 한 PR이 하나의 커밋으로 남습니다. `main`이 갱신되면 GitHub Pages에 배포하고 같은 결과를 `gh-pages`에 기록합니다. Pages의 배포 소스는 **GitHub Actions**로 설정합니다.
