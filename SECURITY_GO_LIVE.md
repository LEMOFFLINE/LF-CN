# 领峰官网上线安全清单

## 必须完成

- 生产环境不要上传 `.env.local`，只在服务器上配置真实环境变量。
- 轮换所有曾经出现在备份包、聊天记录、旧 `.env` 文件里的密钥和第三方 API Key。
- `JWT_SECRET` 使用 32 字节以上随机字符串，不要使用模板值。
- 数据库使用专用账号，不要用 `postgres` 超级用户运行网站。
- PostgreSQL 只监听内网或 `127.0.0.1`，云服务器安全组不要开放 `5432`。
- 生产环境设置正式域名：
  - `SITE_URL=https://你的域名`
  - `NEXT_PUBLIC_SITE_URL=https://你的域名`
  - 如有多个域名，用 `ALLOWED_ORIGINS=https://a.com,https://b.com`
- 生产环境通过 HTTPS 访问，并在 Nginx 或网关层配置 HTTP 到 HTTPS 跳转。

## 管理后台

- `/api/auth/register` 在生产环境已关闭；管理员账号应通过服务器脚本或数据库初始化创建。
- 后台写入接口已要求管理员登录，并会校验请求来源。
- 管理员密码不要复用云服务器、数据库或邮箱密码。

## Nginx / 网关建议

- 添加 HSTS：
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- 对 `/api/contact`、`/api/auth/login` 做基础限流。
- 限制请求体大小，例如 `client_max_body_size 8m`。
- 不暴露 `.env*`、备份包、数据库备份、日志文件等静态文件。

## 上线后复查

- 未登录访问 `/admin/products` 应跳转 `/login`。
- 未登录请求 `POST /api/products`、`DELETE /api/products`、`POST /api/upload` 应返回 401。
- 外站 Origin 请求写入接口应返回 403。
- `npm audit --omit=dev --registry=https://registry.npmjs.org` 应为 0 vulnerabilities。
- `npm run build` 应成功。
