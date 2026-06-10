<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project: VPVM Agency Backend

### Goal
Production-grade Node.js/Express/TypeScript/MongoDB backend with JWT auth, layered architecture (Controller → Service → Repository → Database). Reusable across agency website, client portal, CRM, SaaS, AI products.

### Key Decisions
- **Runtime**: `ts-node` + `nodemon` for dev, CommonJS output
- **Module resolution**: `moduleResolution: "node"` with `ignoreDeprecations: "6.0"` (ts-node can't resolve `.js` → `.ts` with `node16`)
- **No `.js` extensions** in relative imports (ts-node/CJS limitation)
- **Auth pattern**: Global Express augmentation (`declare global { namespace Express { interface Request { user?: TokenPayload } } }`) enables `req.user` on plain `Request` — `AuthRequest` type is redundant but kept for explicitness
- **Error handling**: `ApiError` class with `statusCode` + optional `errors`; `asyncHandler` wrapper for all controllers; global error middleware
- **Response shape**: `ApiResponse.success()` / `ApiResponse.error()` with `ApiResponseType<T>` interface containing `{ success, message, data?, errors?, meta? }`
- **Validation**: Zod schemas validate `{ body, query, params, cookies }` in middleware, reassign `req.body` etc.

### Fixed Issues
- `ApiResponseType` missing `errors?: unknown[]` field (caused `TS2353`)
- All 7 controller files had `)on(` instead of `).json(` (missing `s` character)
- Error middleware originally had `err: unknown` → changed to `err: Error` externally

### Remaining Verification
Can't run `tsc` in sandbox (EPERM on child process spawn). After `npm install`, run:
```powershell
cd backend
npx tsc --noEmit
```
Likely remaining issues to watch for (none confirmed):
- Mongoose 9 generic compatibility (`Model<IUser, object, IUserMethods>`)
- `express-rate-limit` `message` type vs custom object shape
- `res.cookie()` type augmentation from `@types/cookie-parser`
