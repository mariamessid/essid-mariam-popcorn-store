# Image Node légère (alpine = Linux minimal)
FROM node:20-alpine
WORKDIR /app
# On copie d'abord package.json : Docker met en cache l'installation des
# dépendances tant que package.json ne change pas (builds plus rapides).
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
