# FatePal Local MCP 1.5.0

[简体中文](#本地运行) · [繁體中文](#在本機執行) · [Source and notices](https://github.com/PRCrecluse/fatepal/tree/local-mcp-v1.5.0) · [Seven tool examples](https://prcrecluse.github.io/fatepal/local-mcp/)

## Try a case without sharing a birth record

Unzip [the portable Node package](https://github.com/PRCrecluse/fatepal/releases/download/local-mcp-v1.5.0/FatePal-Local-MCP-1.5.0.zip). Use a terminal in the extracted directory with Node.js 20 or newer. The ready-to-run file includes its dependencies. No API key or npm install is needed. On macOS or Linux, verify the extracted files and replay the synthetic requests.

```sh
shasum -a 256 -c SHA256SUMS
node fatepal-local.mjs --allow-local-inputs < requests.jsonl
```

In Windows Command Prompt, run the second command as shown. In PowerShell, use `Get-Content -Encoding UTF8 requests.jsonl | node fatepal-local.mjs --allow-local-inputs`.

Expect 17 response lines. Request 4 finds two instants at 01:30 in New York. Request 5 tests a skipped minute. Request 12 keeps an unknown hour unknown. Request 13 compares the same English chapter with two different hour pillars. The wording is unchanged and the cited value moves from 偏印 to 比肩. Request 14 opts into a precise BaZi cycle time. Requests 15–17 each verify a different pattern against the same chart.

## Connect a client only if you trust it

To use the seven tools in a client that supports MCP over stdio, choose a separate server name such as `fatepal-local`. Set its command to `node`. Supply two arguments in order, the **absolute path** to `fatepal-local.mjs` and then `--allow-local-inputs`. Use an absolute path to Node if the client has a different search path. Start it without the input redirection used in the example.

The server reads requests from standard input. It does not open a listening port, write a chart file or keep a chart session. The client can log messages or send them to a model provider. Check that client's privacy settings before entering any personal data. Use the included synthetic cases first. Treat chart outputs and client transcripts as sensitive.

For the [twelve sample-only tools](https://github.com/PRCrecluse/fatepal/blob/v1.5.0/docs/agents.md), keep the existing Chart Lab extension. That extension accepts only published cases. The portable program here is a separate command. It exits with status 2 if its flag is missing.

See the [interface and attribution](https://github.com/PRCrecluse/fatepal/blob/local-mcp-v1.5.0/docs/local-mcp.md). The archive also contains `protocol.md`, `tools.json`, `NOTICE.md` and third-party license texts. The output describes traditional interpretations for cultural study. Test agreement measures software behavior.

## 本地运行

解压后在文件夹中打开终端。用 Node.js 20 或更高版本执行上方的示例，不需要安装其他依赖。18 行请求里有 1 行初始化通知，正常返回 17 行。第 4 条响应给出纽约回拨时同一个 01:30 对应的两个时刻。第 5 条查到春季跳时的缺口。第 12 条保留未知时辰，第 13 条对照同一句英文短评所引用的两个十神。第 14 条查看起运时间，之后三条核对三套体系各自的格局。

接入可信的 MCP 客户端时，单独配置 `fatepal-local`。命令填写 `node`，两个参数依次填写 `fatepal-local.mjs` 的绝对路径和 `--allow-local-inputs`。示例中的输入重定向无需填入配置。程序本身只通过标准输入输出交互，客户端可能记录或转发输入与结果。建议先试合成样例。仅需公开案例时可继续使用原来的 12 项工具。

## 在本機執行

解壓縮後，在資料夾開啟終端機。安裝 Node.js 20 以上版本即可執行範例。第 4 筆回應列出紐約時鐘撥慢後，兩次凌晨 1 點半各自對應的 UTC 時刻。第 5 筆示範日光節約時間開始時跳過的分鐘。第 12 筆保留時辰不詳，第 13 筆可比對英文解讀引用的十神。第 14 筆列出起運時間，接下來三筆分別查閱三套系統的格局。

若要連接可信任的 MCP 用戶端，請另設 `fatepal-local`。指令為 `node`，第一個參數填入 `fatepal-local.mjs` 的絕對路徑，第二個參數填入 `--allow-local-inputs`。用戶端可能儲存或轉送輸入與結果，請先用範例資料測試。原有 12 項工具仍只讀取公開案例。
