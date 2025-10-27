# 🧩 Mattermost Plugin Custom Example

이 저장소는 **Mattermost**의 RHS(Right Hand Sidebar) 영역에서 동작하는 커스텀 플러그인 예제입니다.  
React + TypeScript + Vite 기반으로 개발되었으며, Docker 환경에서 손쉽게 실행할 수 있습니다.


## 📁 프로젝트 구조

```
.
├── build.sh                # 플러그인 빌드 스크립트
├── docker/
│   ├── config.env          # Docker 환경 변수 설정
│   └── docker-compose.yml  # Mattermost 실행용 Compose 파일
├── webapp/                 # 플러그인 프론트엔드 프로젝트
│   ├── dist/               # 빌드 결과물
│   ├── node_modules/       # npm 의존성
│   └── src/                # 플러그인 소스 코드
├── package.json
└── README.md
```

## ⚙️ 사전 준비

1. **Node.js / npm 설치**
2. **Docker & Docker Compose 설치** 

## 🏗️ 빌드 방법

```bash
./build.sh
```

> 💡 의존성을 최신 버전으로 갱신이 필요한 경우 ./webapp 경로 아래에서 `npm update`를 실행합니다.

## Mattermost Plugin 설치 방법

빌드가 완료되면 프로젝트 최상위 경로에 `custom-plugin.tar.gz` 파일이 생성됩니다.

이 파일은 Mattermost에 접속한 후 다음 경로를 통해 업로드할 수 있습니다.

1. **System Console** → **PLUGINS** → **Plugin Management** 메뉴로 이동합니다.
2. **Upload Plugin** 버튼을 클릭하고, 생성된 `custom-plugin.tar.gz` 파일을 업로드합니다.
3. 업로드가 완료되면 하단으로 이동하여 **Enable** 버튼을 눌러 플러그인을 활성화합니다.

이 과정을 완료하면 해당 커스텀 플러그인을 Mattermost에서 바로 사용할 수 있습니다.
