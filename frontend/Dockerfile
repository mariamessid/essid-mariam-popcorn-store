# ===== ÉTAPE 1 : "build" -> compile Angular avec Node =====
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install                      # installe les dépendances (cache Docker)
COPY . .
RUN npx ng build --configuration production   # produit dist/frontend/browser

# ===== ÉTAPE 2 : image finale -> Nginx sert uniquement les fichiers statiques =====
# Multi-étapes : Node et node_modules ne sont PAS dans l'image finale (très légère).
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html
EXPOSE 80
