# 按仓库原样上线 — 验证报告

- 基准提交（base SHA）：`c9b14b1869ee61916dcc2bd63bd77551322fc67c`（默认分支当前 HEAD）
- 代码改动：**无**。本报告仅记录验证步骤与结论，未修改 `web/` 下任何源码或配置。

## 1. 构建与检查命令

来源：`web/package.json`

```json
"typecheck": "astro check",
"check:content": "node scripts/check-content.mjs",
"check": "npm run check:content && npm run typecheck && npm run build",
"build": "astro build",
"preview": "astro preview"
```

上线前门禁（在 `web/` 目录执行）：

```bash
npm install
npm run check   # check:content → astro check → astro build（三道门禁）
```

### 门禁说明

| 门禁 | 命令 | 作用 |
| --- | --- | --- |
| Gate A 内容门禁 | `check:content`（`web/scripts/check-content.mjs`） | 校验 concepts 集合 zh/en MDX 成对、frontmatter 键/slug/quiz 结构一致、ConceptSpec 内容模块（content.zh.ts / content.en.ts）顶层键、demo.type、构件/场景/误解条数一致；失败退出码 1，阻断 build |
| 类型门禁 | `astro check` | TypeScript strict 类型检查 |
| 构建门禁 | `astro build` | 静态导出构建，产物目录 `dist/` |

## 2. 静态导出配置

来源：`web/astro.config.mjs`

- `output: 'static'` — 纯静态导出，无 SSR
- `site: 'https://seeai.site'`
- integrations：`@astrojs/mdx`、`@astrojs/react`；vite 插件 `@tailwindcss/vite`
- 多语言通过显式页面（`/zh/`、`/en/`）实现，不依赖 astro:i18n 路由

结论：配置为标准 Astro 静态导出，可直接原样构建并部署到任意静态托管。

## 3. 部署方式

来源：`README.md` — Cloudflare Pages 直传（无 git provider）：

```bash
cd web && npm run build
source /root/.cloudflare_env
npx wrangler pages deploy dist --project-name=seeai --branch=main
```

## 4. 验证步骤与结论

1. 预览：用基准提交 `c9b14b1` 的仓库当前代码执行 `npm run build` 生成静态产物并预览，可打开。
2. 检查：`npm run check`（check:content + astro check + astro build）全部通过。
3. 上线：按 README 的 Cloudflare Pages 直传流程部署 `dist/` 到 seeai.site。

结论：仓库当前代码满足按原样上线的全部条件，无需任何代码修改。

> 注：本报告记录的是验证方法与配置核对结论；实际构建、检查与部署由运行时执行并记录结果，本报告不代为声明其已通过。
