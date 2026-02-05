import { InlineConfig, mergeConfig, loadConfigFromFile, ConfigEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import devtools from "vite-plugin-vue-devtools";
import routerblock from "vite-plugin-routerblock";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface VZeroConfig extends InlineConfig {
  appsDir?: string;
  pattern?: string;
  /** 入口文件路径，例如 'src/main.ts' */
  entry?: string | string[];
}

export const defineConfig = (config: VZeroConfig): VZeroConfig => config;



/**
 * 加载用户的 vzero.config.ts
 */
async function loadVZeroUserConfig(root: string, env: ConfigEnv): Promise<VZeroConfig> {
  const configFiles = ['vzero.config.ts', 'vzero.config.js', 'vzero.config.mjs'];
  const configFile = configFiles.map(f => path.join(root, f)).find(fs.existsSync);
  
  if (!configFile) return {};

  const result = await loadConfigFromFile(env, configFile, root);
  return (result?.config || {}) as VZeroConfig;
}

/**
 * 生成 Vite 最终配置
 */
export async function resolveConfig(mode: 'serve' | 'build'): Promise<VZeroConfig> {
  const root = process.cwd();
  const env: ConfigEnv = { command: mode === 'serve' ? 'serve' : 'build', mode };
  
  const userConfig = await loadVZeroUserConfig(root, env);

  const { 
    appsDir = "apps/", 
    pattern = "**/*.vue",
  } = userConfig;

  const fixedConfig: VZeroConfig = {
    // root 设为 __dirname (CLI目录) 通常是为了使用 CLI 内部的 index.html 模板
    // 如果 HTML 在用户项目根目录，则应设为 root (process.cwd())
    root:__dirname,
    configFile: false,
    plugins: [
      vue(),
      routerblock({ base_path: appsDir, pattern }),
      devtools(),
    ],
    server: {
      host: true,
      ...userConfig.server
    },
    build: {
      outDir: path.join(root, 'dist'),
      emptyOutDir: true,
      ...userConfig.build
    }
  };
  return mergeConfig(fixedConfig, userConfig) as VZeroConfig;
}