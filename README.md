# Wotamar

投資家初心者向けの企業カードスワイプアプリです。Tinder風のUIで企業情報を左右スワイプして探索できます。

## 技術スタック

- **Next.js 14** (App Router, TypeScript, React 18)
- **Tailwind CSS** (モバイル優先デザイン)
- **Framer Motion** (ドラッグ＆スワイプ判定)
- **モックデータ** (Supabase連携は後日実装予定)

## 機能

- 企業カードの左右スワイプ
- キーボード操作対応 (←→キー、Enterキー)
- 企業詳細モーダル表示
- MBTI性格タイプの説明
- レスポンシブデザイン
- 20社のサンプル企業データ
- 詳細な株価チャート（移動平均線、ボリューム）

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## デプロイ

### Vercelへのデプロイ

#### 方法1: Vercel CLIを使用

1. **Vercel CLIのインストール**
   ```bash
   npm i -g vercel
   ```

2. **Vercelにログイン**
   ```bash
   vercel login
   ```

3. **プロジェクトのデプロイ**
   ```bash
   vercel
   ```

4. **本番環境へのデプロイ**
   ```bash
   vercel --prod
   ```

#### 方法2: Vercelダッシュボードを使用

1. [Vercel](https://vercel.com) にアクセスしてアカウントを作成
2. "New Project" をクリック
3. GitHubリポジトリをインポート
4. 自動的にビルドとデプロイが実行されます

#### 方法3: GitHub連携

1. このプロジェクトをGitHubリポジトリにプッシュ
2. VercelでGitHubリポジトリを連携
3. プッシュするたびに自動デプロイ

### 環境変数の設定

本番環境でSupabaseを使用する場合は、Vercelダッシュボードで環境変数を設定してください：

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 使用方法

### スワイプ操作
- **左スワイプ**: 企業をスキップ
- **右スワイプ**: 企業を選択して次へ進む

### キーボード操作
- **← キー**: 左スワイプ（スキップ）
- **→ キー**: 右スワイプ（次へ）
- **Enter キー**: 詳細モーダルを開く

### ボタン操作
- **⟵ スキップ**: 左スワイプ
- **⟶ 次へ**: 右スワイプ

## プロジェクト構造

```
wotamar/
├── app/
│   ├── layout.tsx          # ルートレイアウト
│   ├── page.tsx            # メインページ
│   └── globals.css         # グローバルスタイル
├── components/
│   ├── Card.tsx            # 個別カードコンポーネント
│   ├── CardDeck.tsx        # カードデッキ管理
│   └── DetailModal.tsx     # 詳細モーダル
├── lib/
│   ├── supabaseClient.ts   # 型定義とモックデータ
│   ├── mockData.ts         # サンプル企業データ
│   └── mbti.ts            # MBTI説明辞書
├── vercel.json             # Vercel設定
├── .gitignore              # Git除外設定
└── package.json
```

## モックデータについて

現在は20社のサンプル企業データを使用しています。各企業には以下の情報が含まれています：

- 企業名
- 業種
- 企業紹介文
- MBTI性格タイプ
- 株価チャート（60日間のデータ）
- 移動平均線（MA5、MA20）
- ボリューム情報

## カスタマイズ

### MBTI説明の変更
`lib/mbti.ts` ファイルで各MBTIタイプの説明を編集できます。

### カードデザインの変更
`components/Card.tsx` でカードのレイアウトとスタイルを調整できます。

### スワイプ閾値の調整
`components/Card.tsx` の `threshold` 変数でスワイプの感度を調整できます。

### モックデータの追加・変更
`lib/mockData.ts` で企業データを追加・編集できます。

### 株価チャートの調整
`components/Card.tsx` でチャートの表示期間や指標を調整できます。

## 今後の実装予定

- Supabaseとの連携
- リアルタイムデータ取得
- ユーザー認証
- いいね/スキップの履歴保存
- 実際の株価APIとの連携

## ビルド

```bash
npm run build
npm start
```

## ライセンス

MIT License
