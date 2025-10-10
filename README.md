# Node.js Backend

A simple Node.js backend project.

## Getting Started

### Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

In Node.js version below v20.11.0, the "type": "module" error occurs because of the Node version.
To fix it, add "type": "module" to your package.json file.

### Installation
Clone the repository and install dependencies:
```sh
git clone git@github.com:modulobytes/mb_web.git
cd app/api
npm install


Running the Server
Start the backend with:

node index.js

Environment Variables
Create a .env file in the root of the project:

DATABASE_URL="mongodb+srv://nobhanwar:WJqJ9t6dt0czWaIS@cluster0.catrmzc.mongodb.net/modulobytesCrmdb?retryWrites=true&w=majority&appName=Cluster0"


