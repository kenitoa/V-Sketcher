# 37단계 · 캐릭터 원화 데이터 v1

2026-11-20. 합성 캐릭터 120명의 정지 원화 120장과 한·영 캡션을 실험용으로 동결했다. 38단계는 학습 60명과 검증 20명으로 개발을 시작할 수 있다. 최종 40명은 후보와 설정을 확정한 뒤 한 번 평가한다. [출고 기록](../../evidence/phase37/run-01/review.json) · [데이터 버전 및 해시](../../experiments/phase37/v1/release.json)

## 출처·허용 범위와 반입 · T-361, T-363, T-364

Neosapience가 Apache-2.0으로 공개한 TA2.0 Animation Dataset의 고정 리비전에서 가져왔다. 제작사는 합성 영상의 제작 도구와 원 참조 캐릭터 ID를 명시하고 같은 자료로 모델을 학습했다. 시각 자료에 적용되는 출처, 학습·평가·변형과 파생물 이용의 근거, 고지 보존 조건, 개별 참조 그림의 원작자 표기 한계와 이의 제기 경로를 기록했다. 음성과 사용자 프로젝트 자료는 0건이다. 인지한 상용 캐릭터 디자인은 제외했다. [권리 및 변경 고지](../../experiments/phase37/v1/NOTICE.md) · [원 제공자의 데이터 카드](https://huggingface.co/datasets/neosapience/TA2.0_animation_dataset/blob/d1e554cede78d0830349e1fbfb19f7e2a011460b/README.md)

원 메타데이터를 시드 3701로 섞어 정적 클립·VQA 0.4 이상·참조 ID당 하나를 먼저 골랐다. 실제 가져온 750클립을 ID·원본 SHA-256·참조 ID로 기록했다. 120장만 채택했다. 제외 장부는 개별 실패 사유를 확인한 경우, 주석 후보로 채택하지 않은 경우, 상세 심사 범위 밖인 경우를 구분한다. 얼굴 잘림, 가려진 눈, 얼굴의 낮은 명암 대비, 선화와 다른 3D 표현, 원본 안의 검정 띠, 타 작품 디자인과 동일 디자인의 재등장을 실제로 확인했다. 원본 ID가 달라도 등장인물이 같아 보이는 빨간 머리·안경 캐릭터의 두 번째 그림을 제외했다. [반입·제외 장부](../../experiments/phase37/v1/intake.csv)

## 주석·분포·분할 · T-365~367

그림마다 머리색·길이 또는 묶음, 눈 색, 주 의상 종류·색, 대표 액세서리를 판독하고 좌우 눈·입·목의 가시성을 기록했다. 안경 너머로 눈이 보이면 visible, 높은 옷깃이나 목도리가 가리면 neck=covered로 기록한다. 색은 눈에 보이는 대표색으로 단순화한다. 이는 픽셀 마스크나 리깅 좌표가 아니다. 실제 구도·명암 분류와 어휘표로 한국어 캡션 및 영어 학습 설명을 생성하고 검증기에서 다시 조립해 대조한다. [개별 자산 및 주석](../../experiments/phase37/v1/assets.jsonl) · [어휘표](../../experiments/phase37/v1/vocabulary.json)

| 분할 | 캐릭터·원화 | 정면에 가까움 / 약간 돌아봄 | 셀 채색 / 부드러운 명암 |
|---|---:|---:|---:|
| 학습 | 60 | 36 / 24 | 40 / 20 |
| 검증 | 20 | 12 / 8 | 15 / 5 |
| 최종 평가 | 40 | 20 / 20 | 25 / 15 |

갈색 머리 51명, 검정 머리 32명, 갈색 눈 62명이다. 땋은 머리는 2명이고 목이 가려진 그림은 4장이다. 단일 공급원의 합성 일러스트레이션에 치우쳐 있다. 다음 데이터 버전에는 권리 증빙이 있는 다른 제작자의 셀 채색 원화에서 땋은 머리, 드문 눈 색, 다양한 목·옷깃 경계를 우선 확보한다. 신규 예제와 기존 학습·평가 참조 ID·이미지를 대조하고, 현재 최종 세트와 결과는 버전별로 보존한다. [분할별 전체 분포](../../experiments/phase37/v1/distribution.json)

분할 전 참조 ID·원본 파일·디코딩 픽셀·최종 PNG의 중복을 검사했다. 여백을 제외한 32×32 명암 이미지의 DCT 저주파 해시 64비트를 좌우 반전까지 비교한다. 해밍 거리 8 이하는 두 번째 이미지를 제외한다. 빨간 머리·안경의 clip_01170과 clip_07125는 거리가 24였지만 그림을 대조해 두 번째를 제외했다. 120장 전체 7,140쌍의 최소 거리는 10이었다. 가까운 24쌍은 실제 그림도 대조했다. 시드 3702로 400개 분할 후보를 만들어 머리·눈·옷·액세서리 유무·구도·채색의 전체 비율 대비 오차가 작은 후보를 고정했다. 참조 ID는 분할 사이에 공유되지 않는다.

## 재현·평가 · T-368~370

전처리는 0부터 세어 네 번째 영상 프레임을 RGB로 읽고 Lanczos로 512×512로 줄인다. 제공자의 여백 좌표를 같은 비율로 반올림해 잘라낸 뒤 비율을 유지해 중성 회색 정사각형에 중앙 배치한다. 결과는 무손실 RGB PNG다. 파일 전체를 메모리에 올리지 않고 영상 하나씩 임시 디렉터리에서 처리한다. 각 원본 영상·디코딩 픽셀·최종 PNG 해시를 검증한다. 버전 및 재현 환경은 Python 3.14, OpenCV 5.0.0, Pillow 13.0.0이다. [환경 잠금](../../worker/requirements-win-py314.lock) · [검사 및 분할 읽기 도구](../../tools/generation_dataset.py)

저장소 루트에서 다음과 같이 실행한다. 첫 두 명령과 검증·최종 목록은 오프라인이다. 목록은 해당 분할의 익명 ID·상대 경로·한영 설명만 출력한다. rebuild는 고정 리비전에서 원본을 다시 내려받아 바이트까지 대조한다.

```powershell
.venv-product\Scripts\python tools/generation_dataset.py verify
.venv-product\Scripts\python tools/generation_dataset.py list
.venv-product\Scripts\python tools/generation_dataset.py list --split validation
.venv-product\Scripts\python tools/generation_dataset.py list --split final --final-evaluation
.venv-product\Scripts\python tools/generation_dataset.py rebuild
```

최종 설명 40개는 정면·셀 채색이라는 제품 목표를 공통 지정한다. 같은 두 시드로 후보를 생성한다. 첫 시드로 움직임 보정을 시험할 20개와 한 가지 색만 바꾸는 20쌍을 미리 지정하고, 실제 제외 원본·실패 이유도 함께 동결했다. 38단계에서 평가자 3명의 블라인드 평가, 속성 반영·원화 품질·다양성·복제·보정 시간과 조작 수를 기록한다. 이번 버전은 해당 평가의 입력이다. [고정 과제](../../experiments/phase37/v1/evaluation.json) · [평가 기준표](../../experiments/phase37/v1/rubric.md)

## 개별 자산 동의·철회 · T-362

일반 프로젝트 저장과 추론에는 학습 반입 호출이 없다. 사용자 PNG 한 장과 설명을 추가하려면 별도 CLI에서 권리 증빙 파일과 신청서를 지정하고 명시적으로 동의한다. 이번 공개 데이터 버전에는 이 절차를 통한 실제 사용자 자료가 없다. 사용자 자료의 열람·시험은 권한을 제한한 로컬 폴더에서 진행한다. [동의 저장소 도구](../../tools/generation_consent.py)

1. 자료 제공자에게 선택한 이미지와 설명, 사용 목적·만료일, 철회 시 원본 프로젝트 보존과 기존에 전달된 가중치의 회수 한계를 보여 준다. 권리 증빙 원문과 신청서 원문은 별도 개인 보관함에 둔다. 신청서 JSON에는 `policy` 값 `generation-consent-v1`, 선택 PNG의 `asset_sha256`, 증빙의 `proof_sha256`, `caption`, UTC 기준 마지막 허용일 `expires`(YYYY-MM-DD), `purposes` 배열을 넣는다. 허용 목적은 training(학습), evaluation(평가), modification(변형), weights(가중치 제공), output(출력 이용)이다. 당사자가 허용한 목적만 넣는다. SHA-256은 PowerShell `Get-FileHash -Algorithm SHA256` 결과를 소문자로 사용한다.
2. 아래 명령에서 `$store`는 현재 사용자만 접근 가능한 개인 폴더, `$image`, `$form`, `$proof`는 당사자가 지정한 파일이다. init은 처음 한 번만 실행한다. grant는 익명 영수증을 출력한다. 원본 메타데이터를 지운 이미지 사본과 캡션은 training.sqlite에, 영수증·권리 해시·용도·만료일·사용 버전은 rights.sqlite에 저장한다.
3. 작업자는 `read_for(store, receipt, purposes, dataset, checkpoint, release)`로 승인된 목적과 식별자를 등록하고 이미지 한 장과 캡션을 읽는다. 비배포 실험은 release에 `none`을 쓴다. 동일 이미지를 학습과 평가에 중복 사용하면 차단한다. 버전을 사용하거나 새로 제공하기 직전에 `version_available`을 확인한다.
4. 철회하면 식별자로 활성 사본·캡션을 즉시 삭제하고 영향받은 데이터셋·체크포인트·제공 버전을 돌려준다. 신규 제공을 중단하고 영향 없는 버전으로 되돌리거나 해당 그림을 빼고 재학습한다. 이 도구에는 잠재 캐시와 자동 백업이 없다. 외부에 운영 백업을 만들 경우 자료 사본을 30일 안에 만료하고, 현행 권리 원장을 별도로 보존한다. 복원은 training.sqlite만 복구한 뒤 먼저 purge를 실행한다. 모든 자료 읽기에도 최신 원장의 철회·만료가 적용된다.

```powershell
.venv-product\Scripts\python tools/generation_consent.py --store $store init
.venv-product\Scripts\python tools/generation_consent.py --store $store grant --image $image --form $form --proof $proof --agree
.venv-product\Scripts\python tools/generation_consent.py --store $store withdraw $receipt
.venv-product\Scripts\python tools/generation_consent.py --store $store purge
```

