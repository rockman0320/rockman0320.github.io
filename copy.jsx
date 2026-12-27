// copy.jsx — KO / EN content dictionary for the SparrowLabs site

const COPY = {
  ko: {
    lang: 'ko',
    brand: { ko: '참새연구소', en: 'SparrowLabs' },
    guides: [
      { id: 'games', img: 'knight', name: '아로', role: '용감한 꼬마 기사', label: '게임',
        title: '블록 왕국에 온 걸 환영해!',
        line: '나는 꼬마 기사 아로. 여기는 우리 넷이 모험하는 블록 왕국이야. 퍼즐을 풀어 세계를 되살리는 피스 아웃, 성벽을 지키는 탱글 디펜스, 엉킴이 떼 속으로 뛰어드는 탱글 서바이버가 있지. 밤에 여는 달빛 마트와 눈 덮인 마을도 들러 봐. 어디부터 가 볼래?' },
      { id: 'apps', img: 'pip', name: '핍', role: '해체 로봇', label: '앱',
        title: '삐빅. 땅속 작업실입니다.',
        line: '저는 해체 로봇 핍. 이곳에는 휴대폰에서 쓰는 작은 원격·네트워크 도구, Tiny 시리즈 다섯 개가 있습니다. 멀리 있는 컴퓨터를 켜고, 보고, 조작할 수 있습니다. 이름을 굴려서 뽑는 구슬뽑기도 있습니다. 삑.' },
      { id: 'about', img: 'adventurer', name: '린', role: '호기심 많은 탐험가', label: '연구소 소개',
        title: '왜 참새연구소일까? 내가 알아봤어!',
        line: '탐험가 린이야. 우리를 만든 곳이 궁금해서 더 깊이 내려와 봤지. 여기 적힌 기록을 읽어 줄게.' },
      { id: 'contact', img: 'kit', name: '킷', role: '보물 사냥꾼 여우', label: '문의',
        title: '의견은 최고의 보물이지!',
        line: '보물 사냥꾼 킷이야. 앱이나 게임을 해 봤다면 짧게라도 의견을 들려줘. 버그 제보, 기능 제안, 협업 문의 모두 좋아. 만든 사람이 직접 읽고 답장할 거야.' },
    ],
    hero: {
      pick: '누구에게 안내받을까요?',
      tower: '블록을 눌러 빼내 보세요',
      tagline: 'small tools, small breaks.',
      titleA: '불편함을 덜어 주는 도구,',
      titleB: '잠깐',
      titleAccent: '쉬어 가는',
      titleC: '게임.',
      lede:
        '참새연구소는 매일 마주치는 사소한 불편함을 줄이는 도구 앱과, ' +
        '짧은 틈에 가볍게 즐기는 모바일 게임을 만드는 1인 소프트웨어 스튜디오입니다. 기획부터 개발, 배포까지 혼자 합니다.',
      meta: [
        { k: 'studio', v: 'SparrowLabs' },
        { k: 'makes', v: '앱 · 게임' },
        { k: 'established', v: '2026' },
        { k: 'based in', v: 'Seoul, KR' },
        { k: 'focus', v: 'iOS · Android' },
      ],
    },
    about: {
      paragraphs: [
        '참새는 작지만 어디에나 있고, 사람 곁에 가장 가까이 있는 새입니다. ' +
          '참새연구소도 그 이름처럼 크고 거창한 것보다 일상 가까이에 있는 작은 것을 만듭니다. ' +
          '자주 마주치는 불편함을 덜어 주는 도구, 그리고 짧은 틈에 마음 편히 즐기는 게임입니다.',
        '소프트웨어 엔지니어로 오래 일해왔고, 직접 겪은 불편함을 직접 고치는 방식으로 ' +
          '참새연구소를 시작했고, 지금은 게임도 함께 만듭니다. 1인 스튜디오로 운영하며, ' +
          '앱과 게임 하나하나를 천천히, 그러나 끝까지 다듬는 것을 지향합니다.',
      ],
    },
    products: {
      nextSlot: '다음 블록을 준비하고 있어요',
      items: [
        {
          category: 'app',
          title: 'TinySSH',
          icon: 'assets/images/tinyssh_icon.png',
          live: true,
          role: 'for developers · sysadmins',
          status: 'Google Play 출시 · App Store 출시 예정',
          href: 'tinyssh/',
          link: '지원 페이지 ▶',
          copy:
            '모바일에서 SSH 터미널에 빠르게 접속할 수 있는 앱. ' +
            '간결한 UI로 서버 연결의 번거로움을 줄였습니다. ' +
            '언제 어디서나 손 안에서 서버를 점검하세요.',
        },
        {
          category: 'app',
          title: 'TinyRDP',
          icon: 'tinyrdp/icon.png',
          role: 'for Windows PC users',
          status: '출시 준비 중 · Google Play · App Store',
          href: 'tinyrdp/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            '휴대폰에서 집이나 회사의 Windows PC를 그대로 쓰는 원격 데스크톱(RDP) 앱. ' +
            '처음 접속할 때 PC의 인증서를 기억해 두고 안전하게 연결하며, ' +
            '잠든 PC는 Wake-on-LAN으로 깨운 뒤 바로 접속합니다.',
        },
        {
          category: 'app',
          title: 'TinyVNC',
          icon: 'tinyvnc/icon.png',
          role: 'for Mac · Linux · Raspberry Pi',
          status: '출시 준비 중 · Google Play · App Store',
          href: 'tinyvnc/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            'Mac, Linux PC, 라즈베리 파이 화면을 휴대폰에서 보고 조작하는 VNC 뷰어. ' +
            'macOS 화면 공유에 바로 연결되고, 데스크톱 크기를 바꿀 수 있는 서버라면 ' +
            '휴대폰에 맞춰 글씨를 키운 화면을 만들어 줍니다.',
        },
        {
          category: 'app',
          title: 'TinyWOL',
          icon: 'tinywol/icon.png',
          role: 'for home lab · PC users',
          status: '출시 준비 중 · Google Play · App Store',
          href: 'tinywol/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            '탭 한 번으로 휴대폰에서 집의 컴퓨터를 켜는 Wake-on-LAN 리모컨. ' +
            '등록한 컴퓨터가 켜져 있는지 꺼져 있는지도 한눈에 보여 줍니다.',
        },
        {
          category: 'app',
          title: 'TinyScreenShare',
          icon: 'assets/images/remotehub_icon.png',
          live: true,
          role: 'for families · helpers',
          status: 'Google Play 출시 · App Store 출시 예정',
          href: 'tinyscreenshare/#ko',
          link: '지원 페이지 ▶',
          copy:
            '6자리 번호 하나로 안드로이드 폰 화면을 다른 폰에서 실시간으로 보며 대화하는 앱. ' +
            '계정도 친구 등록도 필요 없습니다. ' +
            '“엄마, 거기 버튼 눌러봐”라고 말로만 설명할 필요가 없어집니다. (옛 이름 RemoteHub)',
        },
        {
          category: 'app',
          title: '구슬뽑기',
          icon: 'marblepick/icon.png',
          role: 'for classrooms · streams · meetups',
          status: 'App Store 출시 · Google Play 출시 예정',
          href: 'marblepick/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            '이름을 넣으면 유리구슬이 3D 코스를 굴러 내려가 당첨자를 정하는 뽑기 앱. ' +
            '발표 순서, 당번, 경품 추첨을 다 같이 보면서 정할 수 있습니다. ' +
            '모든 구슬의 당첨 확률이 같고, 이름은 개발자에게 보내지 않습니다.',
        },
        {
          category: 'game',
          title: 'Piece Out',
          icon: 'pieceout/icon.png',
          shots: ['play', 'diorama', 'heroes'].map((n) => `pieceout/shots/ko/${n}.webp`),
          live: true,
          role: 'for puzzle lovers',
          status: 'Google Play · App Store 출시',
          href: 'pieceout/?lang=ko',
          link: '게임 소개 ▶',
          copy:
            '3D 블록을 화살표 방향으로 하나씩 빼내는 힐링 퍼즐 게임. ' +
            '12개 테마 월드, 960개 스테이지에서 블록으로 만든 동물과 물건을 해체합니다. ' +
            '누구나 바로 시작할 수 있지만 갈수록 머리를 쓰게 됩니다.',
        },
        {
          category: 'game',
          title: 'Tangle Defense',
          icon: 'tangledefense/icon.png',
          shots: ['battle', 'worlds', 'boss'].map((n) => `tangledefense/shots/ko/${n}.webp`),
          role: 'for idle game fans',
          status: '출시 준비 중 · Google Play · App Store',
          href: 'tangledefense/?lang=ko',
          link: '게임 소개 ▶',
          copy:
            '영웅이 성벽 위에서 알아서 싸우는 귀여운 복셀 방치형 성 디펜스. ' +
            '보스 카드와 장비로 판마다 다른 빌드를 만들고, 엉킴 마왕에게 빼앗긴 세계를 되찾습니다. ' +
            'Piece Out과 같은 블록 왕국 이야기입니다.',
        },
        {
          category: 'game',
          title: 'Tangle Survivor',
          icon: 'tanglesurvivor/icon.png',
          shots: ['toys', 'beach', 'park'].map((n) => `tanglesurvivor/shots/${n}.webp`),
          role: 'for action fans',
          status: '출시 준비 중 · Google Play',
          href: 'tanglesurvivor/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            '몰려오는 엉킴이 떼 속에서 꼬마 기사 아로를 움직이는 서바이버 액션. ' +
            '공격은 자동이고, 레벨이 오를 때마다 카드를 골라 강해집니다. ' +
            '성 지키기, 포탈 닫기, 친구 구하기처럼 목표와 지형이 다른 40개 세계가 있습니다.',
        },
        {
          category: 'game',
          title: '달빛 마트',
          icon: 'moonlightmart/icon.png',
          shots: ['shop', 'goods', 'upgrade'].map((n) => `moonlightmart/shots/ko/${n}.webp`),
          role: 'for cozy puzzlers',
          status: '출시 준비 중 · Google Play · App Store',
          href: 'moonlightmart/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            '밤에 문을 여는 작은 가게의 3D 정리 퍼즐. ' +
            '동물 손님이 원하는 물건을 골라 벨트가 가득 차기 전에 세 개씩 건네줍니다. ' +
            '시간제한 없이 60개 레벨을 풀고, 번 코인으로 가게를 꾸밉니다.',
        },
        {
          category: 'game',
          title: '눈 마을 제설차',
          icon: 'thawtown/icon.png',
          shots: ['square', 'station', 'lake'].map((n) => `thawtown/shots/ko/${n}.webp`),
          role: 'for cozy gamers',
          status: '출시 준비 중 · Google Play · App Store',
          href: 'thawtown/?lang=ko',
          link: '지원 페이지 ▶',
          copy:
            '펭귄이 모는 작은 제설차로 눈에 파묻힌 마을을 찾아 주는 포근한 게임. ' +
            '눈을 녹여 번 동전으로 제설차를 키우고, 집 둘레를 치우면 창문에 불이 켜집니다. ' +
            '광장부터 등대 언덕까지 다섯 곳을 실패도 시간제한도 없이 치웁니다.',
        },
      ],
    },
    trust: {
      intro:
        '아직 초기 단계입니다. 출시 후 사용자 후기, 스크린샷, 데모, ' +
        '커뮤니티 반응을 이 자리에 차근차근 채워나갈 예정입니다.',
      cells: [
        { k: 'reviews', v: '앱 다운로드 수 / 사용자 후기 — TBD' },
        { k: 'media', v: '스크린샷 및 데모 영상 — TBD' },
        { k: 'coverage', v: '언론 노출 · 커뮤니티 반응 — TBD' },
      ],
    },
    contact: {
      rows: [
        {
          k: 'email',
          v: 'rockman0320+sparrowlabs@gmail.com',
          cta: '메일 쓰기 ▶',
          href: 'mailto:rockman0320+sparrowlabs@gmail.com',
          disabled: false,
        },
        {
          k: 'newsletter',
          v: '새 앱 · 게임 출시 알림 — 준비 중',
          cta: '준비 중',
          disabled: true,
        },
        {
          k: 'feedback',
          v: '앱 내 피드백 폼 또는 이메일로 전달해 주세요.',
          cta: '의견 보내기 ▶',
          href: 'mailto:rockman0320+sparrowlabs@gmail.com',
          disabled: false,
        },
      ],
    },
    footer: {
      left: ['참새연구소 · SparrowLabs', 'Seoul, KR'],
      right: '© 2026 SparrowLabs. All rights reserved.',
    },
  },

  en: {
    lang: 'en',
    brand: { ko: 'SparrowLabs', en: '참새연구소' },
    guides: [
      { id: 'games', img: 'knight', name: 'Arro', role: 'Brave little knight', label: 'Games',
        title: 'Welcome to the Block Kingdom!',
        line: 'I’m Arro, and this is where the four of us go adventuring. Solve puzzles to bring worlds back in Piece Out, hold the castle wall in Tangle Defense, or dive into the swarm in Tangle Survivor. There is also a shop that opens at night and a village under the snow. Where to first?' },
      { id: 'apps', img: 'pip', name: 'Pip', role: 'Un-builder robot', label: 'Apps',
        title: 'Beep. This is the workshop.',
        line: 'I am Pip. Down here we keep the Tiny series: five small remote and network tools for your phone. Wake, view and control computers that are far away. There is also Marblepick, which picks a name by marble race. Boop.' },
      { id: 'about', img: 'adventurer', name: 'Rin', role: 'Curious explorer', label: 'About',
        title: 'Why a sparrow? I went to find out!',
        line: 'Rin here, the explorer. I wanted to know who made us, so I climbed down for a look. Here’s what I found written on the wall.' },
      { id: 'contact', img: 'kit', name: 'Kit', role: 'Treasure-hunting fox', label: 'Contact',
        title: 'Your thoughts are the best treasure!',
        line: 'Kit, treasure hunter. Tried an app or a game? Tell us what you think, even briefly. Bugs, ideas and partnerships are all welcome. The person who made it all reads and answers every email.' },
    ],
    hero: {
      pick: 'Who should show you around?',
      tower: 'Tap a block to slide it out',
      tagline: 'small tools, small breaks.',
      titleA: 'Tools for daily frictions,',
      titleB: 'games for a',
      titleAccent: 'short',
      titleC: 'break.',
      lede:
        'SparrowLabs is a one-person software studio that makes utility apps to ' +
        'smooth over small, everyday frictions, and mobile games to enjoy in the short gaps of the day. ' +
        'Planning, development, and release are done by one person.',
      meta: [
        { k: 'studio', v: 'SparrowLabs' },
        { k: 'makes', v: 'Apps · Games' },
        { k: 'established', v: '2026' },
        { k: 'based in', v: 'Seoul, KR' },
        { k: 'focus', v: 'iOS · Android' },
      ],
    },
    about: {
      paragraphs: [
        'A sparrow is small, but it’s everywhere—the bird that lives closest to people. ' +
          'Like its namesake, SparrowLabs makes small things that sit close to daily life ' +
          'rather than chase grand problems: tools that ease everyday inconveniences, ' +
          'and games to relax with in a spare moment.',
        'I’ve worked as a software engineer for a long time, and started SparrowLabs ' +
          'by fixing the frictions I’d personally felt; these days I make games too. ' +
          'As a one-person studio, I take my time to polish each app and game—slowly, but all the way through.',
      ],
    },
    products: {
      nextSlot: 'Next block in the works',
      items: [
        {
          category: 'app',
          title: 'TinySSH',
          icon: 'assets/images/tinyssh_icon.png',
          live: true,
          role: 'for developers · sysadmins',
          status: 'On Google Play · App Store coming soon',
          href: 'tinyssh/',
          link: 'support ▶',
          copy:
            'A mobile SSH terminal app for quick server access. ' +
            'A clean UI removes the friction of getting on a server. ' +
            'Check on your machines from the palm of your hand, anywhere.',
        },
        {
          category: 'app',
          title: 'TinyRDP',
          icon: 'tinyrdp/icon.png',
          role: 'for Windows PC users',
          status: 'Coming soon · Google Play · App Store',
          href: 'tinyrdp/?lang=en',
          link: 'support ▶',
          copy:
            'A small, fast Remote Desktop (RDP) app for using your Windows PC from your phone. ' +
            'It remembers each PC’s certificate for safe connections, ' +
            'and can wake a sleeping PC with Wake-on-LAN before connecting.',
        },
        {
          category: 'app',
          title: 'TinyVNC',
          icon: 'tinyvnc/icon.png',
          role: 'for Mac · Linux · Raspberry Pi',
          status: 'Coming soon · Google Play · App Store',
          href: 'tinyvnc/?lang=en',
          link: 'support ▶',
          copy:
            'A VNC viewer to see and control your Mac, Linux PC or Raspberry Pi from your phone. ' +
            'It works with macOS Screen Sharing out of the box, and on servers that can resize ' +
            'it makes a desktop that fits your phone, with larger text.',
        },
        {
          category: 'app',
          title: 'TinyWOL',
          icon: 'tinywol/icon.png',
          role: 'for home lab · PC users',
          status: 'Coming soon · Google Play · App Store',
          href: 'tinywol/?lang=en',
          link: 'support ▶',
          copy:
            'A Wake-on-LAN remote that turns on your computers from your phone with one tap, ' +
            'and shows at a glance which of them are on.',
        },
        {
          category: 'app',
          title: 'TinyScreenShare',
          icon: 'assets/images/remotehub_icon.png',
          live: true,
          role: 'for families · helpers',
          status: 'On Google Play · App Store coming soon',
          href: 'tinyscreenshare/',
          link: 'support ▶',
          copy:
            'Watch an Android phone’s screen live from another phone and talk, with just a 6-digit code. ' +
            'No account, no friend list. ' +
            'No more “Mom, tap that button there.” (Formerly RemoteHub.)',
        },
        {
          category: 'app',
          title: 'Marblepick',
          icon: 'marblepick/icon.png',
          role: 'for classrooms · streams · meetups',
          status: 'On the App Store · Google Play coming soon',
          href: 'marblepick/?lang=en',
          link: 'support ▶',
          copy:
            'A name picker where glass marbles race down a 3D course to choose the winner. ' +
            'Settle who goes first, whose turn it is or who gets the prize while everyone watches. ' +
            'Every marble has the same chance, and the names are not sent to us.',
        },
        {
          category: 'game',
          title: 'Piece Out',
          icon: 'pieceout/icon.png',
          shots: ['play', 'diorama', 'heroes'].map((n) => `pieceout/shots/en/${n}.webp`),
          live: true,
          role: 'for puzzle lovers',
          status: 'On Google Play · App Store',
          href: 'pieceout/?lang=en',
          link: 'about the game ▶',
          copy:
            'A relaxing 3D puzzle game: slide blocks out the way their arrows point, one by one. ' +
            'Take apart animals and objects built from blocks across 12 themed worlds and 960 stages. ' +
            'Easy to pick up, and it keeps you thinking.',
        },
        {
          category: 'game',
          title: 'Tangle Defense',
          icon: 'tangledefense/icon.png',
          shots: ['battle', 'worlds', 'boss'].map((n) => `tangledefense/shots/en/${n}.webp`),
          role: 'for idle game fans',
          status: 'Coming soon · Google Play · App Store',
          href: 'tangledefense/?lang=en',
          link: 'about the game ▶',
          copy:
            'A cozy voxel idle castle defense where your hero fights on their own from the wall. ' +
            'Build a new combo every run with boss cards and gear, and win back the worlds taken by the Tangle Lord. ' +
            'Set in the same Block Kingdom as Piece Out.',
        },
        {
          category: 'game',
          title: 'Tangle Survivor',
          icon: 'tanglesurvivor/icon.png',
          shots: ['toys', 'beach', 'park'].map((n) => `tanglesurvivor/shots/${n}.webp`),
          role: 'for action fans',
          status: 'Coming soon · Google Play',
          href: 'tanglesurvivor/?lang=en',
          link: 'support ▶',
          copy:
            'A survivor action game where you steer Arro, the little knight, through swarms of tangles. ' +
            'Attacks are automatic, and every level-up lets you pick a card to grow stronger. ' +
            'Defend a castle, close portals or rescue friends across 40 worlds, each with its own map.',
        },
        {
          category: 'game',
          title: 'Moonlight Mart',
          icon: 'moonlightmart/icon.png',
          shots: ['shop', 'goods', 'upgrade'].map((n) => `moonlightmart/shots/en/${n}.webp`),
          role: 'for cozy puzzlers',
          status: 'Coming soon · Google Play · App Store',
          href: 'moonlightmart/?lang=en',
          link: 'support ▶',
          copy:
            'A cozy 3D sorting puzzle set in a little shop that opens at night. ' +
            'Pick what each animal customer wants and hand over three of a kind before the belt fills up. ' +
            'Play 60 levels with no timer, and spend your coins decorating the shop.',
        },
        {
          category: 'game',
          title: 'Thawtown',
          icon: 'thawtown/icon.png',
          shots: ['square', 'station', 'lake'].map((n) => `thawtown/shots/en/${n}.webp`),
          role: 'for cozy gamers',
          status: 'Coming soon · Google Play · App Store',
          href: 'thawtown/?lang=en',
          link: 'support ▶',
          copy:
            'Dig a buried village out of the snow in a little plow with a penguin at the wheel. ' +
            'Melt snow into coins to upgrade the plow, and clear around a home to light up its windows. ' +
            'Five winter places, from the square to the lighthouse, with no timer and no way to lose.',
        },
      ],
    },
    trust: {
      intro:
        'Still early days. Once the apps ship, this section will fill up with ' +
        'reviews, screenshots, demos, and community responses.',
      cells: [
        { k: 'reviews', v: 'Downloads & user reviews — TBD' },
        { k: 'media', v: 'Screenshots & demo videos — TBD' },
        { k: 'coverage', v: 'Press · community response — TBD' },
      ],
    },
    contact: {
      rows: [
        {
          k: 'email',
          v: 'rockman0320+sparrowlabs@gmail.com',
          cta: 'mail ▶',
          href: 'mailto:rockman0320+sparrowlabs@gmail.com',
          disabled: false,
        },
        {
          k: 'newsletter',
          v: 'New app & game launch alerts — in progress',
          cta: 'coming soon',
          disabled: true,
        },
        {
          k: 'feedback',
          v: 'Send via the in-app feedback form or email.',
          cta: 'feedback ▶',
          href: 'mailto:rockman0320+sparrowlabs@gmail.com',
          disabled: false,
        },
      ],
    },
    footer: {
      left: ['SparrowLabs · 참새연구소', 'Seoul, KR'],
      right: '© 2026 SparrowLabs. All rights reserved.',
    },
  },
};

window.COPY = COPY;
