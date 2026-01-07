# CircleCI Test Splitting設定ガイド

このディレクトリには、2つのCircleCI設定ファイルが含まれています。

## ファイル説明

### 1. `config-normal.yml` - 通常実行版
- **並列度**: 1コンテナ（逐次実行）
- **実行時間**: 8-10分（想定）
- **用途**: 通常のCI/CDパイプライン、デバッグ時

### 2. `config-split.yml` - Test Splitting版
- **並列度**: 4コンテナ（並列実行）
- **実行時間**: 2-3分（想定）
- **用途**: 高速なテスト実行が必要な場合

## 切り替え方法

### 方法1: CircleCI Web UIで切り替え
1. CircleCIのプロジェクト設定ページにアクセス
2. 「Advanced Settings」→「Configuration」セクション
3. 「Use configuration from a path」を有効化
4. 設定ファイルのパスを指定：
   - 通常版: `.circleci/config-normal.yml`
   - Test Splitting版: `.circleci/config-split.yml`

### 方法2: デフォルト設定ファイルを変更
```bash
# Test Splitting版を使用する場合
cp .circleci/config-split.yml .circleci/config.yml

# 通常版に戻す場合
cp .circleci/config-normal.yml .circleci/config.yml
```

### 方法3: ブランチごとに異なる設定を使用
- デフォルトは `config.yml` を使用
- 特定のブランチで別の設定を使う場合は、CircleCIの設定で条件分岐を追加

## 主な違い

| 項目 | config-normal.yml | config-split.yml |
|------|-------------------|------------------|
| parallelism | 1 | 4 |
| 実行方式 | 逐次実行 | 並列実行 |
| Test Splitting | なし | `--split-by=timings` |
| 実行時間 | 8-10分 | 2-3分 |
| Timing Data | 保存 | 保存（必須） |
| AWS認証 | OIDC（aws-cli orb） | OIDC（aws-cli orb） |

## 前提条件

### Test Splitting版を使用する場合
1. **テストフレームワークの設定**
   - JUnit形式のテスト結果を出力する必要があります
   - 例: Jestの場合、`jest-junit`を使用
   ```json
   {
     "scripts": {
       "test": "jest --ci --coverage --reporters=default --reporters=jest-junit"
     }
   }
   ```

2. **テスト結果の出力先**
   - `test-results/junit.xml` にJUnit形式で出力
   - このパスは `store_test_results` で使用されます

3. **初回実行**
   - 初回実行時はタイミングデータがないため、均等分割されます
   - 2回目以降は、前回の実行時間データに基づいて最適に分割されます

## テストフレームワーク別の設定例

### Jest
```json
{
  "devDependencies": {
    "jest": "^29.0.0",
    "jest-junit": "^15.0.0"
  },
  "scripts": {
    "test": "jest --ci --coverage --reporters=default --reporters=jest-junit --outputFile=test-results/junit.xml"
  },
  "jest": {
    "testResultsProcessor": "jest-junit"
  }
}
```

### Vitest
```json
{
  "devDependencies": {
    "vitest": "^1.0.0",
    "@vitest/ui": "^1.0.0"
  },
  "scripts": {
    "test": "vitest run --reporter=junit --outputFile=test-results/junit.xml"
  }
}
```

### Mocha
```json
{
  "devDependencies": {
    "mocha": "^10.0.0",
    "mocha-junit-reporter": "^2.0.0"
  },
  "scripts": {
    "test": "mocha --reporter mocha-junit-reporter --reporter-options mochaFile=test-results/junit.xml"
  }
}
```

## 注意事項

1. **Timing Dataの保存**
   - `store_test_results` が正しく動作するため、JUnit形式のテスト結果が必要です
   - タイミングデータは自動的にCircleCIに保存され、次回の実行で使用されます

2. **テストファイルの検出**
   - `config-split.yml` では、以下のパターンでテストファイルを検出します：
     - `**/*.test.{js,ts}`
     - `**/*.spec.{js,ts}`
     - `**/__tests__/**/*.{js,ts}`
   - プロジェクトの構造に合わせて調整してください

3. **空のテストセット**
   - 分割により、特定のコンテナにテストが割り当てられない場合があります
   - その場合は「No tests to run in this container」と表示され、正常終了します

## AWS認証（OIDC）

両方の設定ファイルでは、**OIDC（OpenID Connect）認証**を使用してAWSと連携しています。

### セキュリティ上の利点
- ✅ **アクセスキー/シークレットキー不要**: 長期有効な認証情報を保存する必要がありません
- ✅ **一時的な認証情報**: 各CI/CD実行ごとに一時的な認証情報が自動生成されます
- ✅ **ロールベースアクセス**: IAMロールベースで権限を管理できます

### 設定内容
- **Orb**: `circleci/aws-cli@4.1.0`
- **IAMロールARN**: `arn:aws:iam::992382483259:role/cci-hidetaka-oidc-role`
- **認証方法**: `aws-cli/setup`ステップでOIDC認証を自動設定

### 前提条件
1. **CircleCI側の設定**
   - CircleCIプロジェクトでOIDCプロバイダーが設定されている必要があります
   - 詳細: [CircleCI OIDC Provider設定](https://circleci.com/docs/openid-connect-tokens/)

2. **AWS側の設定**
   - IAMロール `cci-hidetaka-oidc-role` が存在し、適切な信頼ポリシーが設定されている必要があります
   - 信頼ポリシーでCircleCIのOIDCプロバイダーからのAssumeRoleを許可する必要があります

### 使用方法
設定ファイル内で `aws-cli/setup` ステップが実行されると、自動的にAWS認証が設定されます。
その後、`aws` コマンドを実行する際に、追加の認証設定は不要です。

```yaml
- aws-cli/setup:
    role_arn: arn:aws:iam::992382483259:role/cci-hidetaka-oidc-role
```

### トラブルシューティング
- OIDC認証が失敗する場合、IAMロールの信頼ポリシーを確認してください
- CircleCIプロジェクトでOIDCプロバイダーが有効になっているか確認してください

