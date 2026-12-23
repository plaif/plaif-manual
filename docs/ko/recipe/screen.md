# 5.2 화면 구성

<script setup>
import { ArrowLeft, Pencil, Play, Pause, Square, Bug, Minus, Plus, Percent, BotOff, Save } from '@lucide/vue'
</script>

<style scoped>
.tool-icons { display: inline-flex; gap: 5px; align-items: center; vertical-align: middle; }
.tool-icons svg { width: 18px; height: 18px; }
</style>

<ManualImage src="/images/05-01-recipe-edit.png" caption="그림 5-1 레시피 편집 화면" />

| 영역 | 위치 | 내용 |
|---|---|---|
| 도구 모음 | 맨 위 | 목록으로, 레시피 이름, 실행 버튼, 디버그 모드, 전체 속도, 에이전트 해제, 저장 |
| 탭 | 도구 모음 아래 | 특수 페이즈 전환(방패 모양), 일반 페이즈, 백그라운드 페이즈, 파라미터, 외부 모니터, 실행 모니터(실행 중에만) |
| 현재 위치 | 탭 오른쪽 | 왼팔·오른팔 팔 끝의 현재 좌표(X, Y, Z, Rx, Ry, Rz)와 허리의 현재 각도 |
| 사이드바 | 왼쪽 | 블록 탭(블록 고르기)과 편집 탭(여러 블록 한꺼번에 다루기) |
| 블록 표 | 가운데 | 페이즈·컬럼·블록이 표 모양으로 보입니다. |
| 설정 창 | 오른쪽 | 고른 블록이나 페이즈의 값을 정합니다. 무언가를 고르면 나타납니다. |

## 도구 모음

| 아이콘 | 항목 | 하는 일 |
|---|---|---|
| <span class="tool-icons" aria-hidden="true"><ArrowLeft /></span> | 목록으로 | 레시피 목록으로 돌아갑니다. |
| <span class="tool-icons" aria-hidden="true"><Pencil /></span> | 레시피 이름 | 이름을 누르면 고칠 수 있습니다. 다 고친 뒤 Enter를 누르거나 다른 곳을 누르면 "변경하시겠습니까?"라고 묻고, 확인하면 이름만 바로 저장됩니다. 아직 한 번도 저장하지 않은 레시피는 처음 **저장**할 때 이름이 함께 저장됩니다. |
| <span class="tool-icons" aria-hidden="true"><Play /><Pause /><Square /></span> | 실행 · 일시정지 · 정지 | 레시피를 실행하고 멈춥니다. ([6장](/ko/manual/execution)) |
| <span class="tool-icons" aria-hidden="true"><Bug /></span> | 디버그 모드 | 한 블록씩 확인하며 실행하는 모드를 켜고 끕니다. ([6장](/ko/manual/execution)) |
| <span class="tool-icons" aria-hidden="true"><Minus /><Plus /><Percent /></span> | 전체 속도 | 레시피 전체의 속도 비율입니다. −/+ 버튼은 1%씩 바꿉니다. ([6장](/ko/manual/execution)) |
| <span class="tool-icons" aria-hidden="true"><BotOff /></span> | 에이전트 해제 | 현재 불러온 AI 에이전트를 모두 해제합니다. 다시 사용하려면 에이전트를 다시 불러와야 합니다. |
| <span class="tool-icons" aria-hidden="true"><Save /></span> | 저장 | 지금까지 고친 내용을 저장합니다. |

::: warning 주의
저장하지 않고 다른 화면으로 가려고 하면 "저장하지 않고 이동하시겠습니까?"라고 묻습니다. **이동**을 누르면 고친 내용이 사라집니다. 편집 중에는 ‘저장’ 버튼을 자주 누릅니다. ([2장](/ko/manual/interface/unsaved) "저장하지 않고 나갈 때")
:::

레시피 실행 중(일시정지 포함)에는 **목록으로**, 레시피 이름 고치기, **저장**, **에이전트 해제**를 쓸 수 없습니다.

AiSA 블록이 쓸 에이전트를 불러오는 동안에는 화면 위쪽 가운데에 "에이전트 로드 중" 알림이 떠 있습니다. 이 알림은 저절로 사라지지 않고, 불러오기가 끝나거나 화면을 떠나면 닫힙니다. 불러오는 동안에는 **에이전트 해제**를 누를 수 없습니다.
