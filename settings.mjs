import {loadEnvFile} from 'node:process';
import {fileURLToPath} from 'node:url';
try { loadEnvFile(fileURLToPath(new URL('./.env.local',import.meta.url))); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
export const sibling = name => fileURLToPath(new URL('../'+name,import.meta.url));
