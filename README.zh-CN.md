# Engineering Skills

[English](README.md) · 简体中文 · [运行示例](#复现切换账号后显示旧数据) · [MIT 许可证](LICENSE)

给编程助手用的四个独立[技能](https://agentskills.io/specification)。需求还没定时，先把验收条件写清楚。遇到 BUG 时，先找出哪一步开始出错。改完以后，用原场景验证，再审查有没有影响其他功能。四个技能可以单独使用。

## 一键安装

以 [Codex](https://developers.openai.com/codex/skills/) 为例，先安装 Git 和自带 `npx` 的 Node.js 22.20.0 或更高版本。打开**你打算使用这些技能的项目根目录**，在终端粘贴下面这一行，按回车。

如果已经安装过同名技能，先比较内容。命令会跳过确认，可能覆盖你修改过的同名文件。

```sh
npx --yes skills@1.13.1 add yeung-cloud/engineering-skills --agent codex --project --yes --no-telemetry
```

[Skills CLI](https://github.com/vercel-labs/skills) 会把四个技能放进当前项目的 `.agents/skills/`，并在 `skills-lock.json` 里记录来源仓库和提交编号。这条命令关闭了安装器的遥测。只想安装排错技能，可以在命令末尾加上 `--skill project-debugging`。

用 Codex 打开这个项目，输入 `$`，选择 `project-debugging`。可以先用下面这句话试试。

> 只排查，先别改。我从账号 A 切到 B，界面短暂显示 B，接着又变回 A。是不是接口返回了错误的账号？改代码前要先查什么？

<details>
<summary>手动安装或使用其他编程助手</summary>

[下载仓库压缩包](https://github.com/yeung-cloud/engineering-skills/archive/refs/heads/main.zip)并解压。打开 [skills/](skills/)，将需要的技能文件夹逐个复制到你的客户端读取技能的目录，保留文件夹名和里面的 `SKILL.md`。

Codex 可以选项目级目录 `.agents/skills/`，也可以选当前用户的目录 `~/.agents/skills/`。选一个位置即可。以项目级安装为例，排错技能的完整相对路径是 `.agents/skills/project-debugging/SKILL.md`。检查每个名称只出现一次。手动复制和使用技能本身都不需要 Node.js。

</details>

## 怎么选技能

| 技能 | 可以这样说 | 重点看什么 |
| --- | --- | --- |
| [`requirement-review`](skills/requirement-review/SKILL.md) 需求评审 | 导出超时后允许重试，但不能生成两份文件。先出方案，等我确认。 | 逐个澄清关键决定，给出包含重复请求的编号验收条件。 |
| [`project-debugging`](skills/project-debugging/SKILL.md) 排查 BUG | 查一下为什么又显示上一个账号，先别改文件。 | 对比可能的原因，指出最早出错的一步和仍缺的证据。 |
| [`project-verification`](skills/project-verification/SKILL.md) 验证改动 | 对比新旧导出，确认是不是真的变快了。 | 用相同输入核对行数、内容和顺序，再比较耗时。 |
| [`project-review`](skills/project-review/SKILL.md) 代码审查 | 请完整审查这次配置变更。哪些调用方依赖被删掉的默认值？ | 指出具体触发条件、受影响的调用方、审查结论和未验证项。 |

## 复现切换账号后显示旧数据

**为什么切到 B 后又显示 A？** 我们让加载了 `project-debugging` 的助手只读分析[原始渲染函数](examples/account-switch.mjs#L4-L9)和下面的记录。预期是只有最近一次选择的请求可以更新界面。

```text
选择 A #1 → 选择 B #2 → B #2 返回 → 显示 B #2 → A #1 返回 → 显示 A #1
```

助手指出，第一次能确认的错误发生在最后的「显示 A #1」。函数收到任何响应都会更新界面，旧请求也能覆盖新结果。仅凭这段记录无法确认接口实际返回的内容。助手建议检查**全部渲染记录**，给每个视图的请求加上递增编号，并测试切回 A 的情况。

我们用可控的异步请求写了[可运行示例](examples/account-switch.mjs)。下载仓库后，在**本仓库根目录**执行下面的命令。示例无需联网，不调用模型，也不用安装额外依赖。

```sh
node examples/account-switch.mjs
```

每一行都先完成所有账号切换，再按指定顺序让请求返回。数字是请求编号。

| 切换顺序 | 返回顺序 | 原代码显示过的内容 | 只允许最新请求更新后 |
| --- | --- | --- | --- |
| A → B | 2, 1 | B #2 → A #1 | B #2 |
| A → B | 1, 2 | A #1 → B #2 | B #2 |
| A → B → A | 2, 3, 1 | B #2 → A #3 → A #1 | A #3 |

第二行最后停在 B，但中间闪过了 A，只检查最终画面就会漏报。第三行如果只核对账号名，第一次 A 的旧数据仍能覆盖第三次请求的新数据。三种情况在 Node.js 22.23.1 下各从空状态运行两次，断言全部通过。这个示例展示了一次实际排查和回归检查，不能据此推断模型准确率或线上性能。

**安装实测**使用 Linux 和 Codex CLI 0.180.0。在三个彼此独立的目录中，空目录识别到本套技能 0 个，只安装排错技能时识别到 1 个，完整安装后识别到 4 个。四份安装文件均与仓库原文逐字节一致。

## 使用边界

技能正文是英文，助手会按用户使用的语言回复。技能不会安装钩子或后台任务，也不会授予额外权限。构建和测试命令由项目提供。真实数据库保持只读，需要写入的测试使用可销毁的隔离数据，禁止发送真实通知。只有获得授权才发起独立复核，复核者返回结果后停止。

## 致谢

[pstack](https://github.com/cursor/plugins/tree/main/pstack) 和 [Superpowers](https://github.com/obra/superpowers) 启发了这套技能中验证假设、复现故障和核实结果的做法。使用时无需安装这两个项目。

## 许可证

[MIT](LICENSE)。Copyright (c) 2026 Engineering Skills contributors.
