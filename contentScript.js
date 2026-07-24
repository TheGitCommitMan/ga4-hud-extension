// contentScript.js - inject GA4 gtag snippet into the page
(function(){
  // Create the external gtag script tag
  const gtagSrc = document.createElement('script');
  gtagSrc.async = true;
  gtagSrc.src = 'https://www.googletagmanager.com/gtag/js?id=G-RN41M36MWL';
  document.head.appendChild(gtagSrc);

  // Create the inline gtag configuration script
  const gtagInline = document.createElement('script');
  gtagInline.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-RN41M36MWL');
  `;
  document.head.appendChild(gtagInline);

  // Initialize event counter in storage
  chrome.storage.local.get({eventCount: 0}, function(result){
    const count = result.eventCount;
    // Send initial count to popup if open
    chrome.runtime.sendMessage({type:'eventCount', count});
  });

  // Listen for GA4 events (this is a placeholder – actual event hooking would require GA4 config)
  // For demo, we increment count on any click on the page
  document.addEventListener('click', function(){
    chrome.storage.local.get({eventCount:0}, function(res){
      const newCount = res.eventCount + 1;
      chrome.storage.local.set({eventCount:newCount});
      chrome.runtime.sendMessage({type:'eventCount', count:newCount});
    });
  });
})();
