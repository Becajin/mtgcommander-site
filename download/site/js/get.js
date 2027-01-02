/* The download page's code box: the starter is on the site only locked (deploy/lock_starter.js). The typed
   invite code goes to the game server (through mtg.becajin.de), which answers with the starter's key for a code
   that is on (Invites.kt; the user, Dec 6: one code per person for sign-up, download and the browser version);
   the page then opens the starter and saves it as MTGCommander-starter.zip. The Linux button (the user, Dec 25)
   gets the Linux starter (keys.json "linux", locked with the same key) as MTGCommander-starter-linux.tar.gz. */
(function () {
  "use strict";
  var form = document.getElementById("unlock");
  if (!form) return;
  var input = form.querySelector("input"), btns = form.querySelectorAll("button"), msg = form.querySelector(".msg");
  function say(text, bad) { msg.textContent = text; msg.classList.toggle("bad", !!bad); }
  function busy(on) { for (var i = 0; i < btns.length; i++) btns[i].disabled = on; }
  function b64(s) { var b = atob(String(s).replace(/[^A-Za-z0-9+\/=]/g, "")), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
    if (!(window.crypto && crypto.subtle)) { say("This browser can't open the download. Try a current Chrome, Edge or Firefox.", true); busy(true); return; }
  try { var saved = localStorage.getItem("mtgc-friend-code"); if (saved) input.value = saved; } catch (e) {}

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var linux = !!(e.submitter && e.submitter.value === "linux");
    var saveAs = linux ? "MTGCommander-starter-linux.tar.gz" : "MTGCommander-starter.zip";
    var code = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 8) { say("Type your invite code from your host.", true); input.focus(); return; }
    busy(true);
    say("Checking the code…");
    try {
      var all = await (await fetch("keys.json", { cache: "no-store" })).json();
      var k = linux ? all.linux : all;
      if (!k) { say("The Linux download isn't up yet. Try again after the next update.", true); return; }
      k.server = all.server;
      var r0;
      try {
        r0 = await fetch(k.server, { method: "POST", body: input.value.trim(), cache: "no-store" });
      } catch (e1) { say("The game server isn't answering. Try again later.", true); return; }
      if (r0.status === 403) { say("That code doesn't work. Check it with your host.", true); return; }
      if (r0.status === 429) { say("Too many wrong codes. Wait ten minutes, then try again.", true); return; }
      if (!r0.ok) { say("The game server isn't answering. Try again later.", true); return; }
      var keys = ((await r0.json()).keys || []);
      try { localStorage.setItem("mtgc-friend-code", input.value.trim()); } catch (e2) {}

      var r = await fetch(k.file, { cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      var data = new Uint8Array(k.size), at = 0, reader = r.body.getReader();
      for (;;) {
        var part = await reader.read();
        if (part.done) break;
        if (at + part.value.length > data.length) { var big = new Uint8Array(at + part.value.length); big.set(data.subarray(0, at)); data = big; }
        data.set(part.value, at); at += part.value.length;
        say("Downloading… " + Math.min(100, Math.floor(at * 100 / k.size)) + " %");
      }
      data = data.subarray(0, at);
      // (a download cut off on the way can't be opened: said so, not "changed meanwhile"; a friend, Dec 10)
      if (at < k.size) { say("The download broke off at " + Math.floor(at * 100 / k.size) + " %. Check your connection and try again.", true); return; }
      if (!keys.length) { say("The game server can't open the download right now. Tell your host.", true); return; }
      say("Unpacking…");
      // (the newest key first; the one before while the site still serves the older starter)
      var zip = null;
      for (var i = keys.length - 1; i >= 0 && !zip; i--) {
        try {
          var key = await crypto.subtle.importKey("raw", b64(keys[i]), "AES-GCM", false, ["decrypt"]);
          zip = await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(0, 12) }, key, data.slice(12));
        } catch (e3) { zip = null; }
      }
      if (!zip) {
        // (a whole file no key opens: an older copy from the browser's cache or a new version that went up meanwhile)
        say(at > k.size ? "The download came out too big. Reload the page (Ctrl+F5) and try again."
          : "The download couldn't be opened: maybe an older copy or a new version went up meanwhile. Reload the page (Ctrl+F5) and try again. Still not working? Tell your host.", true);
        return;
      }
      var url = URL.createObjectURL(new Blob([zip], { type: linux ? "application/gzip" : "application/zip" }));
      var a = document.createElement("a");
      a.href = url; a.download = saveAs;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      say(linux ? "Done: " + saveAs + " is in your downloads. Unpack it and start MTGCommander.x86_64."
        : "Done: " + saveAs + " is in your downloads. Unzip it and start MTGCommander.exe.");
    } catch (err) {
      say("The download broke off (" + ((err && err.message) || "no reason given") + "). Check your connection and try again.", true);
    } finally {
      busy(false);
    }
  });
})();
