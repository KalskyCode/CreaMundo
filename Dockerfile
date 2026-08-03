# 1. Etap zależności - instalujemy tylko to, co potrzebne do budowania
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2. Etap budowania - kompilujemy TypeScript, Tailwind i Next.js
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Budujemy aplikację w trybie standalone
RUN npm run build

# 3. Etap uruchomieniowy - czyste, bezpieczne środowisko bez narzędzi deweloperskich
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Tworzymy użytkownika bez uprawnień roota (kluczowe dla bezpieczeństwa!)
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Kopiujemy tylko niezbędne pliki wygenerowane w etapie standalone
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
