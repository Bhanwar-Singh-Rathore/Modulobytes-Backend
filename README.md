# MB Web API

Express-based backend API for the `mb_web` project.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB connection string

## Project Setup

1. Install dependencies:

```bash
npm install
```

This installs all packages from `package.json`.

2. Create your environment files:

```bash
cp .env.example .env.local
cp .env.example .env
cp .env.example .env.prod
```

Which file is used where:

- `.env.local` is used by `npm run dev`
- `.env` is used by `npm start`
- `.env.prod` is used by Docker and Docker Compose

3. Update the environment values:

```env
DATABASE_URL=mongodb+srv://nobhanwar:WJqJ9t6dt0czWaIS@cluster0.catrmzc.mongodb.net/modulobytesCrmdb?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=modulobytest@123seeYouSoon
CLOUDINARY_CLOUD_NAME=dwkzmlv9a
CLOUDINARY_API_KEY=513947287663992
CLOUDINARY_API_SECRET=Msn9CEDE38aV1SLNAjRU1vGVMPM
AUTH_SERVER_URL=https://auth.modulobytes.com
REALM=modulobytes
CLIENT_ID=modulobytes
CLIENT_SECRET=u2vDV1OIV6UC76kmQjLQoXahI1mzWZbY
JWKS_URI=https://auth.modulobytes.com/realms/modulobytes/protocol/openid-connect/certs
ISSUER=https://auth.modulobytes.com/realms/modulobytes

```

## Run Locally

Start the API in local development mode:

```bash
npm run dev
```

This runs `node index.js :local`, so the app loads values from `.env.local`.

Start the API in production mode without Docker:

```bash
npm start
```

This runs `node index.js`, so the app loads values from `.env`.

## Run With Docker

Build the Docker image:

```bash
docker build -t mb-web-api .
```

This creates a production image for the API using the local `Dockerfile`.

Run the container:

```bash
docker run -d \
  --name mb-web-api \
  --env-file .env.prod \
  -p 3000:3000 \
  mb-web-api
```

What each option does:

- `-d` runs the container in the background.
- `--name mb-web-api` gives the container a readable name.
- `--env-file .env.prod` loads your Docker production environment variables.
- `-p 3000:3000` maps server port `3000` to container port `3000`.

View running containers:

```bash
docker ps
```

View logs:

```bash
docker logs -f mb-web-api
```

Stop the container:

```bash
docker stop mb-web-api
```

Start it again:

```bash
docker start mb-web-api
```

Remove it:

```bash
docker rm -f mb-web-api
```

## Deploy On a Server

1. Copy the project to your server.
2. Install Docker.
3. Create a production `.env.prod` file from `.env.example`.
4. Run:

```bash
docker build -t mb-web-api .
docker run -d \
  --name mb-web-api \
  --env-file .env.prod \
  -p 3000:3000 \
  mb-web-api
```

5. Confirm the app is running:

```bash
docker ps
docker logs -f mb-web-api
```

If your server has a firewall, allow the port you expose, usually `3000`.
