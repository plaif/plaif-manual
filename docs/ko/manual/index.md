---
pageClass: manual-index
title: 목차와 읽는 방법
---

<script setup>
import { useData } from 'vitepress'
const { theme } = useData()
</script>

# 목차와 읽는 방법 <span>PLAiF Studio v{{ theme.studioVersion }}</span> {#manual-overview}

## 이 매뉴얼에 대해

이 매뉴얼은 PLAiF Studio로 로봇에게 작업을 가르치고 실행하는 방법을 설명합니다. 로봇을 다뤄 본 적이 없는 분도 따라 할 수 있도록, 처음 나오는 말은 그 자리에서 풀어 쓰고 [15장](/ko/glossary) 용어집에 모아 두었습니다.

## 목차

| 장 | 제목 | 내용 |
|---|---|---|
| 1 | [시작하기](/ko/manual/getting-started) | 프로그램으로 할 수 있는 일, 로봇의 구성, 위치를 나타내는 방법, 작업을 가르치는 흐름, 안전 수칙 |
| 2 | [공통 화면](/ko/manual/interface) | 상단 표시줄, 메뉴, 외부 제어, 컨트롤 매니저, 핸드가이드, 동작 모드, 상태창, 실행 조건, 실행 중 화면 잠금, 화면을 덮는 안내 창, 숫자 입력판 |
| 3 | [홈](/ko/manual/home) | 처음 화면과 각 기능으로 가는 카드 |
| 4 | [레시피](/ko/manual/recipes) | 레시피 목록, 만들기, 복사, 삭제, 내보내기와 가져오기 |
| 5 | [레시피 편집](/ko/recipe/structure) | 페이즈·컬럼·블록 구조, 블록 놓기, 블록 사용 안 함, 블록 설정 창, 페이즈 설정, 특수 페이즈(일시정지·재개·종료), 편집 탭, 백그라운드 페이즈, 파라미터, 트레이 |
| 6 | [레시피 실행과 디버그](/ko/manual/execution) | 실행, 일시정지, 정지, 전체 속도, 실행 중 창, 디버그 모드 |
| 7 | [로봇 콘솔](/ko/manual/robot-console) | 조그, 포즈 입력, 그리퍼·입출력 조작, 화면 분할 |
| 8 | [블록 설명](/ko/blocks/common) | 블록 종류별 하는 일과 설정, 블렌딩, 포즈 티칭, 조건식 입력과 내장 함수 |
| 9 | [블록 라이브러리](/ko/manual/block-library) | 블록 묶음 만들기와 레시피에서 쓰기 |
| 10 | [포즈 라이브러리](/ko/manual/pose-library) | 자주 쓰는 로봇 자세 저장과 관리 |
| 11 | [모드버스 라이브러리](/ko/manual/modbus-library) | 외부 설비(PLC 등)와의 통신 설정, 맵의 칸 역할, 외부 설비의 레시피·로봇 명령 |
| 12 | [학습](/ko/manual/training) | 로봇이 스스로 작업을 익히게 하는 학습 기능 |
| 13 | [시스템](/ko/manual/system) | 레시피 로그 찾기, 버전과 라이선스 확인, 화면 언어 설정 |
| 14 | [문제 해결](/ko/troubleshooting) | 장치 상태의 뜻과 증상별 조치 |
| 15 | [용어집](/ko/glossary) | 이 매뉴얼에 나오는 용어 |

## 읽는 순서

- **처음 쓰는 분**: [1장](/ko/manual/getting-started) → [2장](/ko/manual/interface) → [7장](/ko/manual/robot-console)(로봇 움직여 보기) → [10장](/ko/manual/pose-library)(위치 저장) → 4·[5장](/ko/recipe/structure)(레시피 만들기) → [6장](/ko/manual/execution)(실행) 순서로 읽습니다.
- **레시피를 만드는 분**: [5장](/ko/recipe/structure)과 [8장](/ko/blocks/common)을 옆에 두고 봅니다.
- **외부 설비와 연동하는 분**은 [11장](/ko/manual/modbus-library)에서 모드버스 연결을, [8.7절](/ko/blocks/parameters)에서 모드버스 블록을, [5.9절](/ko/recipe/parameters)에서 파라미터 설정을 확인합니다.
- **문제가 생겼을 때**: [14장](/ko/troubleshooting)을 먼저 봅니다.

## 표기 규칙

| 표기 | 뜻 |
|---|---|
| **굵은 글씨** | 화면에 보이는 버튼, 탭, 항목 이름 |
| "따옴표" | 화면에 나오는 안내 문장 |
| > **주의** | 지키지 않으면 사람이 다치거나 장비가 상하거나 데이터를 잃을 수 있는 내용 |
| > **참고** | 알아 두면 좋은 내용 |
| (○장) | 자세한 설명이 있는 장 |

이 매뉴얼에는 시뮬레이션(SIM) 장비에서 찍은 그림과 현재 앱을 예제 데이터로 실행해 찍은 그림이 함께 나옵니다. 장비 구성(그리퍼, 카메라, 허리 유무)과 설치 버전에 따라 보이는 메뉴와 블록이 조금 다를 수 있습니다.
