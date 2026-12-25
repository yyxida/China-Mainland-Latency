const URL = "https://www.bilibili.com";
const TIMEOUT = 5;
const start = Date.now();

$httpClient.head({
    url: URL,
    timeout: TIMEOUT,
    headers: { "Cache-Control": "no-cache" }
}, (error, response) => {
    if (error || !response) {
        $done({ content: "Error", backgroundColor: "#757575" });
        return;
    }
    const ms = Date.now() - start;
    const color = ms < 100 ? "#28965A" :
                  ms < 200 ? "#76A73B" :
                  ms < 300 ? "#D99B20" : "#D94C4C";
    $done({ content: `${ms} ms`, backgroundColor: color });
});
