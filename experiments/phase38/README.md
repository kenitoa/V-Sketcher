# 38단계 로컬 모델 실험

기반 모델은 CompVis Stable Diffusion v1.4, 자체 학습 대상은 UNet attention의 query·key·value·output 선형층에 삽입한 LoRA다. 기반 UNet, VAE, 텍스트 인코더의 원래 가중치는 고정한다. 학습 사전 처리에는 37단계의 영어 주석과 PNG를 사용한다. 앱 실행 환경과 학습 환경은 따로 설치한다. [기반 모델 파일 목록](./base.json) · [원화·권리·분할](../phase37/v1/release.json)

## 설치

Windows x64, Python 3.12, CUDA 지원 NVIDIA GPU를 기준으로 했다. 아래에서 `$w`는 사용자가 관리하는 모델/실험 저장 폴더다. 기존 환경에서는 설치 단계를 한 번만 수행한다. 저장소 루트에서 실행한다.

```powershell
$w = Join-Path $env:LOCALAPPDATA '2DSketcher/ml38'
# 일반 Python 런처에서는 같은 3.12.16 설치를 지정한다.
py -V:Astral/CPython3.12.16 -m venv "$w/env"
$py = Join-Path $w 'env/Scripts/python.exe'
& $py -m pip install --no-cache-dir torch==2.7.1 torchvision==0.22.1 --index-url https://download.pytorch.org/whl/cu128
& $py -m pip install --no-cache-dir -r experiments/phase38/requirements-win-py312.txt
& $py tools/generation_base.py "$w/base" --install
```

모델·토큰화기·안전 검사기를 포함한 16개 파일을 리비전과 SHA-256으로 확인한다. 설치 후 학습과 검증은 오프라인이다. 가중치를 제공하는 경우 원 저작권 고지와 CreativeML Open RAIL-M 전문, 변경 고지와 이용 제한을 함께 전달해야 한다. 데이터셋 고지와 라이선스도 함께 검토한다. [제공자 라이선스](./BASE-LICENSE.txt) · [데이터셋 고지](../phase37/v1/NOTICE.md)

## 학습·중단·재개

```powershell
& $py tools/generation_train.py --base "$w/base" --cache "$w/encoded.safetensors" encode
& $py tools/generation_train.py --base "$w/base" --cache "$w/encoded.safetensors" train --run "$w/r4" --rank 4 --steps 180 --until 30
& $py tools/generation_train.py --base "$w/base" --cache "$w/encoded.safetensors" train --run "$w/r4" --rank 4 --steps 180
& $py tools/generation_train.py --base "$w/base" --cache "$w/encoded.safetensors" train --run "$w/r8" --rank 8 --steps 180
```

카메라·사용자 프로젝트 자료 없이 학습 60명과 검증 20명의 특징만 캐시한다. 배치 1, 기울기 체크포인팅, BF16 연산, FP32 어댑터를 사용한다. 같은 시드로 매 에폭 순서를 섞고 각 단계의 잡음과 시간 인덱스를 재현한다. 검증 손실은 검증 20명에 동일한 잡음과 시간 인덱스를 적용한 예측 MSE다. 요청한 모습과 편집 적합성은 생성 출력에서 따로 확인한다.

30스텝마다, 그리고 요청한 중단 지점에서 임시 디렉터리에 어댑터·AdamW 상태·손실 이력을 기록한 뒤 한 번에 확정한다. 최근 두 지점을 보존한다. 같은 설정으로 실행하면 최신 상태의 해시를 대조하고 손상된 상태는 격리한 뒤 직전 정상 상태를 읽는다. 코드·데이터·캐시·기반 모델·환경·설정이 달라지면 새 실험 폴더를 쓴다.

## 생성 비교·제작 적합성

```powershell
& $py tools/generation_compare.py --base "$w/base" --out "$w/baseline"
& $py tools/generation_compare.py --base "$w/base" --adapter "$w/r4/step-00180/adapter.safetensors" --out "$w/validation-r4"
.venv-product\Scripts\python tools/generation_authoring_check.py "$w/validation-r4"
& $py tools/generation_blind_review.py prepare "$w/blind" "$w/baseline" "$w/validation-r4"
```

생성 비교는 동일한 설명·시드·DDIM 20스텝·CFG 7.5·512px로 실행한다. 안전 검사에서 차단되면 상태를 기록하고 분모에 포함한다. 해시와 학습 그림 중 지각 거리 상위 3개, 메모리와 지연을 요청별 기록에 연결한다. 제품 worker와 같은 얼굴 검출·부위 분석·구조 생성 경로로 눈·입의 독립 픽셀 변화와 중립 복원을 측정한다.

블라인드 검토자에게는 `blind/review` 폴더만 전달한다. `private-key.json`은 집계 담당자가 보관한다. 검토자는 원본과 1080p에서 외형을 확인해 머리색·머리 길이·눈 색·의상 종류·의상 색·액세서리 순서로 지정 속성 일치 여부를 기입한다. 액세서리 지정이 없으면 불필요한 추가 여부를 본다. 스타일은 얼굴 인상·선·머리카락·의상 세부를 각각 1~5점으로 기록한다. 각자 작성한 세 평가표를 `score`에 전달하면 지정 속성은 다수결, 스타일은 평균으로 집계한다. 보정 조작 수와 시간, 반복 채널 동작, 복제 판정 및 OBS/INP 결과는 원래 평가표에 별도로 기록한다. [37단계 고정 평가표](../phase37/v1/rubric.md)

최종 평가를 시작할 때에는 기반 리비전(`baseRevision`), 데이터 릴리스 해시(`dataset`), 비교 도구 해시(`comparisonCode`)와 최종 어댑터 해시(`adapterSha`), 조건문 버전(`promptProfile`)을 담은 동결 기록을 보존한다. `--split final --freeze 기록.json`은 그 후보와 기반 대조군으로 최종 40개 설명의 두 시드 및 색 변경 20개를 처리한다. 같은 출력 폴더에 재실행하면 기존 실험을 보호한다.

## 동결 후보와 실측 자료

저장소의 rank 4 어댑터에는 최종 스텝의 가중치와 구성, 재현 식별자가 있다. AdamW 상태를 포함한 학습 재개용 체크포인트는 학습 명령이 만든 실험 폴더에 보존한다. 아래 첫 명령은 **검증 분할**에 동결 가중치를 적용한다. 검토자에게는 마지막 명령으로 생성한 `review/index.html`과 같은 폴더의 PNG를 함께 제공한다. 각자 가명으로 판단한 후 평가표를 로컬 JSON 파일로 저장하고, 세 파일을 `score` 명령에 전달한다. [실행 판정 및 가중치 이용 조건](../../docs/planning/38-generation-training.md)

```powershell
$adapter = "experiments/phase38/rank4/step-00180/adapter.safetensors"
& $py tools/generation_compare.py --base "$w/base" --adapter $adapter --prompt-profile portrait --out "$w/new-validation"
.venv-product/Scripts/python tools/generation_authoring_check.py "$w/new-validation"
node tools/generation_project_check.cjs "$w/new-validation" --export-inp --broadcast
.venv-product/Scripts/python tools/generation_native_check.py "$w/new-validation"
.venv-product/Scripts/python tools/generation_blind_review.py prepare "$w/final-blind" "$w/final-base" "$w/final-adapter"
.venv-product/Scripts/python tools/generation_blind_review.py score "$w/final-blind" ballot-a.json ballot-b.json ballot-c.json
```

편집기 실험에는 제품 빌드, 제품용 Python 환경, 얼굴 모델, 04단계에 확인한 Windows용 OBS와 Inochi Session이 필요하다. 편집기를 새 프로필에서 시작해 원화 가져오기·대상 선택·구조 적용·저장·다시 열기·동작을 시험한다. OBS 브라우저 소스를 비운 뒤 매번 새 앱 출력을 읽고 투명 픽셀과 콘텐츠 영역을 측정한다. 독립 INP 검사는 해당 파일로 실행한 Inochi Session의 창에서 원화와 기하학적으로 일치하는 특징점을 찾는다. 이 검사는 외부 프로그램에서 캐릭터가 표시되는지를 측정한다. 편집 조작수와 시간은 자동화가 수행한 준비 작업 기준이다.

검증 그림 첫 장의 단색 배경 제거 진단은 편집기 시험에 `--one --edge-background --broadcast`를 전달한다. 앱의 기본 단색 제거 허용값 20을 사용한다.

최종 명령은 검증 명령에 `--split final --freeze <동결 기록>`을 추가한다. 양쪽 모두 `--prompt-profile portrait`로 실행하며 기반 모델에서는 `--adapter`를 생략한다. 실제 1회차의 개봉 표식과 최종 결과는 [run-01](../../evidence/phase38/run-01/freeze.json)에 보관한다. 같은 40명에 맞춰 모델을 수정하면 후속 검증에는 별도의 최종 세트가 필요하다.
