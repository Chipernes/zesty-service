const DEFAULTS: { [varName: string]: string } = {};
const CONFIG: { [env: string]: { [varName: string]: string } } = {};

export const CURRENT_ENV = process.env.NODE_ENV || 'local';
export const isLocal = CURRENT_ENV === 'local';
export const isDev = CURRENT_ENV === 'dev';
export const isProduction = CURRENT_ENV === 'prod';

function getConfigVar(varName: string): string {
  return process.env[varName] || CONFIG[CURRENT_ENV][varName] || DEFAULTS[varName];
}

export default getConfigVar;
