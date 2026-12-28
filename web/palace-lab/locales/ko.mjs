import koStars from '../../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/ko-KR/star.js'
import twStars from '../../../vendor/openfate/ziwei-engine/vendor/iztro/lib/i18n/locales/zh-TW/star.js'

const source = { date: '2024-03-01', time: '00:12', offset: 9, longitude: 129.08, latitude: 35.18,
  gender: 'female', midnight: true }
const ko = koStars.default ?? koStars
const tw = twStars.default ?? twStars
const names = Object.fromEntries(Object.keys(tw).map((k) => [tw[k], ko[k]]))
// Read the exact characters. 天德 and 福德 are distinct, as are 截空 and 截中.
Object.assign(names, {
  天德: '천덕', 截空: '절공', 祿存: '녹존', 鈴星: '영성', 年解: '연해',
  命宮: '명궁', 兄弟: '형제', 夫妻: '부처', 子女: '자녀', 財帛: '재백', 疾厄: '질액',
  遷移: '천이', 僕役: '노복', 官祿: '관록', 田宅: '전택', 福德: '복덕', 父母: '부모',
  廟: '묘 廟', 旺: '왕 旺', 得: '득 得', 利: '리 利', 平: '평 平', 不: '불 不', 陷: '함 陷',
  水二局: '수이국 水二局', 木三局: '목삼국 木三局', 金四局: '금사국 金四局',
  土五局: '토오국 土五局', 火六局: '화육국 火六局',
})
const script = (n) => names[n] || n
const full = (p) => p.name === '命宮' ? '명궁' : script(p.name) + '궁'
const type = (k) => ({ 祿: '화록', 權: '화권', 科: '화과', 忌: '화기' })[k]

export default {
  lang: 'ko', name: '한국어',
  notation: {
    script, palace: (p) => script(p.name), full, type, separator: '·',
    star: (n) => script(n) + ' ' + n, change: (t) => script(t.star) + ' ' + type(t.type), original: true,
  },
  region: {
    sample: { id: 'KR-BUS', zone: 'Asia/Seoul', a: { ...source, solar: false }, b: { ...source, solar: true } },
    option: '부산 · 00:12', start: '부산 예시 열기', back: 'FPX-018로 돌아가기',
    question: '부산 0시 12분, 명궁은 그대로인데 주성이 왜 달라질까요?',
    answer: '부산의 한 지점(동경 129.08도, 북위 35.18도)에서 2024년 3월 1일 00:12로 기록한 가상 사례입니다. 여성으로 설정하고 날짜는 자정에 바꿉니다. A는 한국 표준시(Asia/Seoul, UTC+09:00)를 써서 명궁에 자미와 천부가 놓입니다. B는 진태양시로 보정하면 2월 29일 23:35:56입니다. 둘 다 자시라 명궁은 인(寅)에 있지만 별을 배치하는 날짜가 달라집니다. B의 명궁에는 주성이 없어 대궁인 천이궁의 천기와 태음을 빌려 봅니다. 사주 계산에서는 보정한 시각에서 초 미만을 버려 23:35:55로 표시합니다. 자미두수에서는 보정량을 초 단위로 반올림해 23:35:56이 됩니다. 이 사례에서는 1초 차이로 날짜나 시진이 달라지지 않습니다.',
  },
  topic: {
    rollover: '날짜 변경', solar: '태양시 보정', fold: '시각 중복', hour: '시진 경계',
    minutes: '15분 뒤', latitude: '위도', longitude: '경도', morning: '09:37 · 천이궁',
  },
  title: '자미두수 명반 계산과 12궁 보는 법',
  description: '브라우저에서 자미두수 명반을 만들고 본궁과 대궁, 두 삼합궁을 함께 살펴보세요. 관록궁에 주성이 없는 사례로 어떤 별을 빌리는지, 사화가 어느 궁에 있는지 확인할 수 있습니다.',
  language: '언어', skip: '명반으로 건너뛰기', h1: '자미두수 12궁',
  enter: '명반 만들기', edit: '입력 수정', offline: '오프라인 저장',
  offlineNote: '저장한 파일은 가상 사례로 열립니다. 직접 입력한 값은 파일에 포함되지 않습니다.',
  example: '예시 선택', examples: '가상 사례', own: '직접 만든 명반', other: 'A와 B 중 선택',
  clear: '입력값을 지우고 첫 예시로 돌아가기', chart: '12궁', mapHelp: '살펴볼 궁을 선택하세요.',
  lead: (home, from, empty) => empty
    ? `${home}은 ${from}의 주성을 빌려 봅니다. 궁을 선택하면 별이 어디에 놓였는지 확인할 수 있습니다.`
    : `${home}에 주성이 있습니다. 궁을 선택해 대궁과 두 삼합궁을 함께 살펴보세요.`,
  explain: (home, from, stars, empty) => empty
    ? `${home}에는 주성이 없어 대궁인 ${from}에서 주성을 빌려 봅니다. 빌려 보는 별은 ${stars}입니다.`
    : `${home}의 주성은 ${stars}입니다. 이 궁에 있는 주성으로 풀이합니다.`,
  base: '본궁', opposite: '대궁', trine: '삼합궁', trines: '두 삼합궁',
  body: '신궁', life: '명궁', bodyMark: '신', empty: '주성 없음', emptyShort: '공궁',
  seat: '본궁 주성', borrow: '차성', principal: '주성', group: ['주성', '보조성', '잡성'],
  none: '없음', change: '사화', star: '별', light: '밝기', place: '궁',
  four: '삼방사정', inspect: '별 확인', details: '계산 조건', rule: '판정 규칙',
  source: '주성을 읽어 온 경로', trace: '원본 필드 보기', compare: 'A와 B 비교', side: '명반',
  noJS: '현재는 가상 사례 FPX-018 B를 보여 줍니다. 궁을 바꾸거나 명반을 계산하려면 자바스크립트를 켜세요.',
  data: '명반 계산 조건', date: '현지 날짜', time: '현지 시각', local: '기록된 일시',
  age: '대한 연령', clock: '계산 기준 시각', day: '날짜 변경 시각', placement: '별 배치 기준일',
  lunar: '음력 연 / 월 / 일', leap: '윤달', bureau: '오행국', gender: '대한 계산용 성별',
  female: '여성', male: '남성', solar: '진태양시', civil: '현지 시각',
  coords: '경도 / 위도', longitude: '경도', latitude: '위도', timeReference: '시차 지정 방식',
  zone: 'IANA 시간대', offset: 'UTC 시차', archived: 'UTC 기준 일시',
  apply: '명반 보기', cancel: '취소', choose: '선택', try: '현재 예시 불러오기',
  zoneHelp: '출생지의 시간대를 입력하세요. 브라우저가 가진 시간대 정보로 당시의 시차를 확인합니다.',
  offsetHelp: '서머타임을 반영한 당시 시차를 +05:45 또는 5.75처럼 입력하세요. 시차만 입력하면 현지 시각의 중복이나 누락을 확인할 수 없습니다.',
  coordHelp: '경도와 위도는 십진수로 입력하세요. 서경과 남위는 음수, 동경과 북위는 양수입니다.',
  inputHelp: '보정 전 기록에 있는 현지 시각을 입력하세요. 날짜와 시각을 분 단위까지 알아야 합니다.',
  private: '이 탭에서 계산합니다. 페이지는 입력값을 URL이나 브라우저 저장소에 남기지 않습니다. 개인정보를 입력하기 전에 확장 프로그램과 자동 완성 설정도 확인하세요.',
  invalid: '날짜와 시각, 좌표, 계산 조건을 확인한 뒤 다시 시도하세요.',
  badDate: '1901년부터 2098년 사이의 유효한 양력 날짜를 입력하세요.',
  badTime: '기록에 있는 시와 분을 입력하세요. 시각을 모르면 임의로 자정을 넣지 마세요.',
  badGender: '전통 방식에 따라 대한을 계산할 때 쓸 성별을 선택하세요.',
  badOffset: 'UTC 시차는 −12:00부터 +14:00까지 분 단위로 입력하세요.',
  badCoords: '경도는 ±180도 이내로, 위도는 −90도보다 크고 90도보다 작은 값으로 입력하세요.',
  badZone: 'Asia/Seoul처럼 이 브라우저가 인식할 수 있는 시간대를 입력하세요.',
  gap: '시계를 앞당겨 이 시각을 건너뛰었습니다. 원래 기록과 시간대를 다시 확인하세요.',
  fold: '시계를 뒤로 돌려 같은 시각이 두 번 있었습니다. 어느 쪽인지 확정하려면 별도의 기록이 필요합니다. 후보를 선택하면 해당 시각으로 계산해 볼 수 있습니다.',
  unsupported: '당시의 시차로는 계산할 수 없습니다. 반올림하지 말고 원래 값을 보존하세요.',
  native: '각 궁에 배치된 별',
  nativeNote: '궁을 펼치면 별과 사화를 볼 수 있습니다. 주성을 빌려 보더라도 그 별과 사화는 원래 궁에 남습니다. 별 이름 옆에 원래 한자를 함께 표시합니다. 계산 결과에 표시할 값이 없으면 ‘—’로 나타납니다.',
  fields: '원본 필드', field: 'JSON 포인터', value: '원래 값',
  search: '경로나 값으로 검색', reset: '모두 보기', noMatch: '일치하는 필드가 없습니다',
  rawNote: '경로는 openfate-ziwei-natal/1을 기준으로 합니다. 값은 원래 한자로 표시합니다. []는 빈 배열이고 null은 값이 없다는 뜻입니다.',
  chapter: '중문 해설 장 번호', methods: '명반 읽는 법',
  lessons: [
    ['공궁에도 사화가 있을 수 있나요?',
      '공궁은 주성이 없는 궁을 뜻합니다. FPX-018 B의 관록궁에는 문창이 있어 화과가 붙습니다. 맞은편 부처궁에서 빌려 보는 주성은 천기와 천량입니다. 천기의 화권은 부처궁에 남으므로 문창의 화과와 구분해서 읽습니다.'],
    ['A와 B는 무엇이 다른가요?',
      'FPX-018의 기록 시각은 모두 2016년 6월 19일 23:36(UTC+08:00)입니다. 자정에 날짜를 바꾸는 A는 관록궁에 파군이 있습니다. 23시에 날짜를 바꾸는 B는 6월 20일을 기준으로 별을 배치해 관록궁이 공궁입니다. 문창은 두 명반 모두 관록궁에 있습니다.'],
    ['삼방사정에 해당하는 네 궁은 어떻게 찾나요?',
      '인(寅)을 0으로, 축(丑)을 11로 놓습니다. 본궁 번호에 6을 더하면 대궁, 4와 8을 각각 더하면 두 삼합궁입니다. 12 이상이면 12를 뺍니다. 술(戌)은 8이므로 대궁은 2, 삼합궁은 0과 4입니다. 신궁 표시는 12궁 중 하나에 붙습니다.'],
    ['어떤 시각을 입력해야 하나요?',
      '보정 전 현지 시각에 당시의 UTC 시차나 IANA 시간대를 함께 입력하세요. 브라우저의 시간대 정보에 따라 건너뛴 시각이면 원기록을 확인하세요. 같은 시각이 두 번 있었다면 별도 기록으로 구별할 수 있을 때까지 두 후보를 모두 남겨 둡니다. 진태양시 보정은 한 번만 적용하세요.'],
  ],
  reproducible: '첫 예시를 다시 계산하는 법',
  conventions: '이 예시는 중주파 방식으로 별을 배치하고 윤달을 전반과 후반으로 나누어 처리합니다. 유파별로 기준이 다를 수 있습니다. Node.js 20 이상에서 프로젝트가 지정한 버전의 의존성을 설치한 뒤 프로젝트 최상위 폴더에서 다음 명령을 실행하세요.',
  engine: '계산 소스 코드', ruleGuide: '자미두수 판정 규칙(영문)', mcp: '로컬 MCP(영문)',
  notices: '소프트웨어 라이선스 및 고지', guide: '개발자 안내서(영문)',
  credits: 'FatePal 기여자들이 만든 도구입니다. 계산과 해설 규칙은 OpenFate를 따르며 별 배치에는 SylarLong의 iztro를 사용합니다.',
  scope: '전통문화 학습과 소프트웨어 검증을 위한 자료입니다. 이 결과로 예측 정확도를 판단할 수 없습니다.',
}
