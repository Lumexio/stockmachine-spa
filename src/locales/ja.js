import legal from './legal/ja.js'

export default {
  "legal": legal,
  "nav": {
    "label": "メイン",
    "home": "ホーム",
    "pricing": "料金",
    "download": "ダウンロード",
    "language": "言語",
    "start": "無料で始める"
  },
  "home": {
    "title": "棚にあるものを、ひと目で。",
    "body": "StockMachineは商品、すべての入出庫、在庫不足のアラートを記録します。1店舗でも10拠点でも。Web、デスクトップ、Androidで。",
    "ctaFree": "無料で始める",
    "ctaPricing": "プランを比較",
    "freeNote": "1拠点・50商品まで無料。カードは不要です。",
    "merchantgoTitle": "merchantgo-連携.txt",
    "merchantgoBody": "飲食店やバーを運営していますか？Pro と Max では MerchantGo レジと接続すると、支払い済みの注文ごとに材料が StockMachine から差し引かれ、返金で戻り、作れなくなった料理はレジで売り切れと表示されます。",
    "merchantgoCta": "MerchantGo について",
    "featuresTitle": "features.txt",
    "features": [
      {
        "title": "商品を整理",
        "desc": "商品、カテゴリ、ラック、棚をひとつの場所で。"
      },
      {
        "title": "すべての入出庫を記録",
        "desc": "入庫と出庫は担当者と日時つきで残り、あとから編集できません。"
      },
      {
        "title": "在庫不足アラート",
        "desc": "最低数を下回った商品を、なくなる前にダッシュボードで知らせます。"
      },
      {
        "title": "複数拠点",
        "desc": "Proで5拠点、Maxで10拠点まで。上部バーから切り替えます。"
      },
      {
        "title": "チームと役割",
        "desc": "Teamプランでは、メンバーや管理者としてチームを招待できます。"
      },
      {
        "title": "インポートとエクスポート",
        "desc": "FreeはExcel、有料プランはCSVとJSON、MaxはPDFレポートにも対応。"
      },
      {
        "title": "Web、デスクトップ、Android",
        "desc": "デスクトップ版はオフラインでも使え、接続が戻ると同期します。"
      },
      {
        "title": "5つの言語",
        "desc": "英語、スペイン語、フランス語、日本語、ロシア語。"
      }
    ]
  },
  "board": {
    "title": "stock-board.demo",
    "sticker": "試してね",
    "caption": "サンプルの在庫ボード",
    "product": "商品",
    "level": "残量",
    "stock": "在庫",
    "move": "入出庫",
    "min": "最低 {min}",
    "low": "不足",
    "out": "{item}を{n}出庫",
    "in": "{item}を{n}入庫",
    "units": "{n}点",
    "value": "評価額 {value}",
    "lowCount": "最低数未満 {n}件",
    "history": "入出庫の履歴",
    "empty": "まだ入出庫はありません。+ と - のボタンで記録してみてください。",
    "entry": "+{n} {item}（残り{qty}）",
    "withdrawal": "-{n} {item}（残り{qty}）",
    "alert": "{item}が最低数{min}を下回りました。",
    "restocked": "{item}が最低数以上に戻りました。",
    "demo": "デモです。何も保存されず、このページの外には送信されません。",
    "reset": "リセット",
    "items": {
      "beans": "コーヒー豆 1kg",
      "milk": "牛乳 1L",
      "cups": "紙コップ",
      "lids": "カップのふた",
      "sugar": "砂糖 1kg"
    }
  },
  "pricing": {
    "title": "シンプルなプラン。無料で始めましょう。",
    "intro": "拠点、商品、メンバーが必要になったらアップグレード。料金は米ドルです。年払いなら2か月分無料。",
    "perMonth": "/月",
    "perYear": "/年",
    "monthly": "月払い",
    "yearly": "年払い",
    "yearlySave": "2か月分無料",
    "solo": "Solo",
    "team": "Team",
    "soloTeam": "個人 {solo}、チーム {team}",
    "choose": "{plan}を選ぶ",
    "start": "無料で始める",
    "sticker": "人気",
    "note": "有料プランはサインイン後、Webアプリで選択・お支払いいただけます。上限はサーバー側で適用されます。",
    "plans": {
      "free": {
        "name": "Free",
        "tagline": "お試しや、ごく小さなお店に。",
        "features": [
          "1拠点",
          "100商品まで",
          "1ユーザー",
          "この端末ではクラウドアカウントなしで使えます",
          "ご自身のGoogle Driveで端末間を同期",
          "Excel（.xlsx）エクスポート"
        ]
      },
      "pro": {
        "name": "Pro",
        "tagline": "数人で運営する成長中のお店に。",
        "features": [
          "3拠点",
          "1,000商品まで",
          "Teamで10アカウントまで",
          "Web、デスクトップ、Androidを当社サーバーで同期",
          "CSV、JSON、Excelのインポートとエクスポート"
        ]
      },
      "max": {
        "name": "Max",
        "tagline": "複数拠点や大きめのチームに。",
        "features": [
          "10拠点",
          "5,000商品まで",
          "Teamで50アカウントまで",
          "チームメンバーの管理",
          "PDFレポート",
          "CSV、JSON、Excelのインポートとエクスポート"
        ]
      }
    }
  },
  "download": {
    "title": "StockMachineを入手",
    "intro": "ブラウザで使うか、デスクトップ版（オフライン対応）またはAndroid版をインストールしてください。",
    "desktop": "デスクトップ",
    "desktopBody": "WindowsとLinux。オフラインでも使え、接続が戻ると同期します。",
    "windows": "Windowsインストーラー（.exe）",
    "linux": "Linuxパッケージ（.deb）",
    "android": "Android",
    "androidBody": "売り場のスマートフォンやタブレットに。",
    "apk": "Androidアプリ（.apk）",
    "web": "Webアプリ",
    "webBody": "インストール不要。どのブラウザからでもサインインできます。",
    "openWeb": "Webアプリを開く",
    "latest": "最新版：{version}",
    "checking": "最新版を確認しています...",
    "note": "ダウンロードはGitHub上のStockMachine公式リリースから提供されます。アカウントと在庫はStockMachineのサーバーに保存され、Freeプランのカタログはご自身のGoogle Driveで同期できます。"
  },
  "footer": {
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "coffee": "開発者にコーヒーを贈る",
    "maker": "Comet Pocket Machineryの製品",
    "rights": "© 2026 StockMachine. 料金は米ドルです。"
  }
}
