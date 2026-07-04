"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const env_js_1 = require("./src/config/env.js");
exports.default = {
    schema: './src/schema/*.ts',
    out: './src/migrations',
    dialect: 'postgresql',
    dbCredentials: {
        url: env_js_1.env.databaseUrl,
    },
};
