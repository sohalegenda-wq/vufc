# VUFC
Telegram-first MMA career manager. Current deployment is a responsive Mini App preview served by a Cloudflare Worker.

- Worker: `vufc-arena`
- Entry: `src/worker.js`
- Public endpoints: `GET /api/health`, `GET /api/fighters`
- UI: athlete dashboard, UFC roster filter and fighter dossiers, divisions, events, live and press-center views.
- `schema.sql`: initial D1 data model.

Contract assignment, admin workflows, Telegram initData verification, bot publishing, finance mutations and fight operations are not enabled in this preview. Cloudflare account D1 quota is currently full (10/10), so the schema has not been applied and no existing database was repurposed.