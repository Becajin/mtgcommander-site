/* The download page's friend code box: the starter is on the site only locked (deploy/lock_starter.js).
   The typed code gives the key (PBKDF2), opens the starter's key in keys.json, then the starter, and saves
   it as MTGCommander-starter.zip. Nothing is sent anywhere: a wrong code simply opens nothing. */
(function () {
  "use strict";
  var form = document.getElementById("unlock");
  if (!form) return;
  var input = form.querySelector("input"), btn = form.querySelector("button"), msg = form.querySelector(".msg");
  function say(text, bad) { msg.textContent = text; msg.classList.toggle("bad", !!bad); }
  function b64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function hex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  if (!(window.crypto && crypto.subtle)) { say("This browser can't open the download. Try a current Chrome, Edge or Firefox.", true); btn.disabled = true; return; }
  try { var saved = localStorage.getItem("mtgc-friend-code"); if (saved) input.value = saved; } catch (e) {}

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    var code = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 8) { say("Type the friend code from your host.", true); input.focus(); return; }
    btn.disabled = true;
    say("Checking the code…");
    try {
      var k = await (await fetch("keys.json", { cache: "no-store" })).json();
      var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveBits"]);
      var bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: b64(k.salt), iterations: k.iter }, base, 512);
      var id = hex(await crypto.subtle.digest("SHA-256", bits.slice(32))).slice(0, 16);
      if (!k.keys[id]) { say("That code doesn't work. Check it with your host.", true); return; }
      var seal = await crypto.subtle.importKey("raw", bits.slice(0, 32), "AES-GCM", false, ["decrypt"]);
      var w = b64(k.keys[id]);
      var key = await crypto.subtle.importKey("raw", await crypto.subtle.decrypt({ name: "AES-GCM", iv: w.slice(0, 12) }, seal, w.slice(12)), "AES-GCM", false, ["decrypt"]);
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
      say("Unpacking…");
      var zip = await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(0, 12) }, key, data.slice(12));
      var url = URL.createObjectURL(new Blob([zip], { type: "application/zip" }));
      var a = document.createElement("a");
      a.href = url; a.download = "MTGCommander-starter.zip";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      say("Done: MTGCommander-starter.zip is in your downloads. Unzip it and start MTGCommander.exe.");
    } catch (err) {
      say("The download didn't work. Try again in a moment.", true);
    } finally {
      btn.disabled = false;
    }
  });
})();
