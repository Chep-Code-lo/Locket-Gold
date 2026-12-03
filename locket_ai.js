var WORKER_URL = "https://api-locket-gold.fabicomcam1710.workers.dev/";
var FILTER_ID = "off";

(function() {
  if (typeof $request === "undefined" || !$request.body) {
    return $done({});
  }

  var headers = $request.headers || {};
  var contentType = (headers["Content-Type"] || headers["content-type"] || "").toLowerCase();

  if (contentType.includes("application/json")) {
    return $done({});
  }

  var filter = FILTER_ID;
  try {
    var stored = $persistentStore.read("ai_filter");
    if (stored) filter = stored;
  } catch(e) {}

  if (!filter || filter === "off" || !WORKER_URL) {
    return $done({});
  }

  var serverUrl = WORKER_URL + "/filter?filter_id=" + encodeURIComponent(filter);

  $httpClient.post({
    url: serverUrl,
    body: $request.body,
    headers: {
      "Content-Type": contentType || "image/jpeg"
    },
    timeout: 40
  }, function(error, response, data) {
    if (!error && response && response.status === 200 && data) {
      $done({ body: data });
    } else {
      $done({});
    }
  });
})();
