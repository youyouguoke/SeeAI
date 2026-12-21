# SeeAI 首次部署就绪报告

核验基准：仓库提交 `2e58977c17d2`（只读核验，未改动任何站点或配置文件）。

## 核验范围

- `web/wrangler.toml` — 项目名 `seeai`，`pages_build_output_dir = "./dist"`，生产分支 `main`，其余分支仅产生预览部署。
- `web/astro.config.mjs` — `output: 'static'`，构建输出为纯静态站点，`./dist` 即 Pages 可直传产物（无 SSR、无 functions）。
- `web/package.json` — 脚本齐备：
  - 构建：`build`: `astro build`（先 `cd web`）
  - 校验：`check` = `check:content` + `typecheck`（`astro check`）+ `build`
  - 部署：`deploy` = `npm run build && wrangler pages deploy dist --project-name=seeai --branch=main`
- `.github/workflows/shipsite-check.yml` — ShipSite 构建检查工作流存在且与上述构建入口一致；workflow 本身不部署、不写入仓库。
- `README.md` — 部署流程与 `package.json` 的 deploy 脚本一致：`cd web && npm run build` 后 `wrangler pages deploy dist --project-name=seeai --branch=main`。

## 首次部署参数

| 项 | 值 |
| --- | --- |
| 构建命令 | `cd web && npm run build` |
| Cloudflare Pages 项目名 | `seeai` |
| 产物路径 | `web/dist`（wrangler.toml `pages_build_output_dir = "./dist"`） |
| 部署命令 | `wrangler pages deploy dist --project-name=seeai --branch=main` |
| 生产分支 | `main` |

## 就绪结论

**就绪。** 配置完整且相互一致，无缺失、无冲突。本次首次部署不需要修改任何源文件或配置文件——仓库当前代码即为上线代码，可直接使用上述命令从仓库代码完成首度发布（此前站点从未部署，无需核对正式站提交）。