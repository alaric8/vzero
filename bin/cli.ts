#!/usr/bin/env node
import * as runFn from "../src/engine";

/**
 * 获取命令行指令
 * process.argv[2] 是用户在命令后面输入的第一个单词
 * 例如: `nuxe build` -> 'build'
 * 例如: `nuxe`       -> undefined
 */
const cmd = process.argv[2] ?? 'server';

const runStart = runFn[cmd] ?? runFn['server'];

runStart();
