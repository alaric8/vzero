import { createServer, build } from "vite";
import path from "node:path";
import { resolveConfig } from "./config";

/**
 * 统一运行函数
 */
async function run(mode: 'serve' | 'build') {
  try {
    const config = await resolveConfig(mode);
    
    if (mode === 'serve') {
      // --- 开发模式 ---
      const server = await createServer(config);
      await server.listen();

      server.config.logger.info(`\n  ⚡ Nuxe 零配置引擎 [开发模式] 已启动`);
      server.printUrls();
      server.bindCLIShortcuts({ print: true });

      // 使用解析后的 appsDir 进行目录监听
      const watchPath = path.join(process.cwd(), config.appsDir || 'apps');
      server.watcher.add(watchPath);
      
    } else {
      // --- 构建模式 ---
      console.log(`\n 📦 Nuxe 正在构建生产环境产物...`);
      await build(config);
      console.log(`\n ✨ 构建完成！产物目录: ${config.build?.outDir}`);
    }
  } catch (e: any) {
    console.error(`\n 🔴 Nuxe ${mode === 'serve' ? '启动' : '构建'}失败: ${e.message}`);
    process.exit(1);
  }
}

export const server = () => run('serve');
export const bundle = () => run('build');