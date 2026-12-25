# China Mainland Latency

将整个目录上传至 GitHub 仓库 main 分支，替换 stoverride 中的 YOUR_USER/YOUR_REPO 为实际仓库路径，再将 stoverride 导入 Stash。

检测使用 HTTPS HEAD，5 秒超时，HTTP 状态码不影响计时。Error 表示请求失败，不一定是超时。延迟包含连接、TLS（如未复用）及服务器响应时间，不等于 ICMP RTT。海外 CDN 和连接复用可能影响结果。脚本及 favicon 尚未在 Stash 实机验证。
