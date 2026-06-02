function track(event) {
  console.log("EVENT:", event);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: event,
    timestamp: new Date().toISOString()
  });
}