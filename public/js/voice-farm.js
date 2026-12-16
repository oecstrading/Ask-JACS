import {
  formatTextForSpeech,
  stopSpeaking,
  parseVoiceCommand,
} from "./accessibility-voice.js";

const el = (id) => document.getElementById("vf" + id);
const panel = el(""),
  video = panel.querySelector("video"),
  image = panel.querySelector("img");
const bridge = () => window.voiceFarmBridge;
const recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const intro =
  "Say help, tasks, summary, camera, or ask a farming question. Say stop to end listening.";
const help =
  "Say tasks, summary, last answer, read page, or camera. Try add task inspect tomatoes, or log expense 20 for seeds. Review before saving. Say next, previous or repeat to read in parts. Say larger text, high contrast, slower, faster, or list tools. Say open ledger or open marketplace to leave the guide. Say cancel to discard a draft. Stop ends listening.";
const names = [
  "home",
  "encyclopedia",
  "marketplace",
  "workflow",
  "ledger",
  "tasks",
  "map",
  "knowledge hub",
  "standards",
  "academy",
  "plans",
  "consult",
];
const prefs = {
  Scale: "1",
  Rate: ".9",
  Contrast: false,
  Reader: false,
  Default: false,
};
try {
  Object.assign(
    prefs,
    JSON.parse(localStorage.getItem("jacs-voice-v1") || "{}"),
  );
} catch {}
let active = false,
  mic,
  generation = 0,
  timer,
  silence = 0,
  parts = [intro],
  position = 0;
let record,
  reviewedContext,
  stream,
  cameraId = 0,
  photo,
  draft = "",
  sending = false,
  autoShot,
  lastCue = "",
  origin;
function settings() {
  for (const k of ["Scale", "Rate"]) el(k).value = prefs[k];
  for (const k of ["Contrast", "Reader", "Default"])
    el(k).setAttribute("aria-pressed", String(prefs[k]));
  panel.style.setProperty("--vfScale", Number(prefs.Scale) || 1);
  panel.classList.toggle("big", Number(prefs.Scale) > 1.2);
  panel.classList.toggle("night", prefs.Contrast);
  el("Text").setAttribute(
    "aria-live",
    prefs.Reader || !window.speechSynthesis ? "polite" : "off",
  );
  try {
    localStorage.setItem("jacs-voice-v1", JSON.stringify(prefs));
  } catch {}
}
settings();
for (const k of ["Scale", "Rate"])
  el(k).onchange = () => {
    prefs[k] = el(k).value;
    settings();
  };
for (const k of ["Contrast", "Reader", "Default"])
  el(k).onclick = () => {
    if (k === "Reader") stop();
    prefs[k] = !prefs[k];
    settings();
  };
function status(message) {
  el("State").textContent = message;
}
function interrupt() {
  generation++;
  clearTimeout(timer);
  const old = mic;
  mic = null;
  if (old)
    try {
      old.abort();
    } catch {}
  stopSpeaking();
}
function stopCamera() {
  cameraId++;
  clearTimeout(autoShot);
  stream?.getTracks().forEach((track) => track.stop());
  video.srcObject = null;
  stream = null;
  el("Photo").hidden = !photo;
}
function clearDraft() {
  record = null;
  reviewedContext = null;
  photo = null;
  draft = "";
  image.removeAttribute("src");
  image.hidden = true;
  el("Photo").hidden = el("Confirm").hidden = true;
  el("Input").value = "";
}
function stop(message = "Stopped. Microphone and camera off.") {
  active = false;
  interrupt();
  stopCamera();
  status(message);
  el("Start").textContent = "Start listening";
}
function listen() {
  if (!active || !panel.open || document.hidden || sending) return;
  interrupt();
  const id = generation;
  let result = "",
    error = "";
  try {
    const rec = (mic = new recognition());
    rec.lang = "en-US";
    rec.continuous = false;
    rec.interimResults = false;
    rec.onstart = () => {
      if (id === generation) status("Listening…");
    };
    rec.onresult = (e) => {
      if (id === generation) result = e.results[0][0].transcript.trim();
    };
    rec.onerror = (e) => {
      error = e.error;
    };
    rec.onend = () => {
      if (id !== generation) return;
      mic = null;
      if (error && error !== "no-speech") {
        stop(
          error === "not-allowed" || error === "service-not-allowed"
            ? "Microphone blocked. Allow microphone access in browser settings, or type below."
            : "Voice input unavailable. Check your microphone and connection, or type below.",
        );
      } else if (result) {
        silence = 0;
        if (prefs.Reader || !window.speechSynthesis) active = false;
        run(result);
      } else if (++silence >= 3 || prefs.Reader)
        stop("No speech heard. Tap Start to try again.");
      else timer = setTimeout(listen, 450);
    };
    rec.start();
  } catch {
    stop("Could not start the microphone. Type below or use phone dictation.");
  }
}
function show() {
  interrupt();
  const id = generation,
    text = parts[position];
  panel.scrollTop = 0;
  el("Text").textContent = text;
  const label =
    parts.length > 1
      ? "Part " + (position + 1) + " of " + parts.length + ". "
      : "";
  status(label + (active ? "Voice guide on" : "Microphone off"));
  el("Start").textContent = active ? "Speak now" : "Start listening";
  if (
    !prefs.Reader &&
    window.speechSynthesis &&
    window.SpeechSynthesisUtterance
  ) {
    const u = new SpeechSynthesisUtterance(label + formatTextForSpeech(text));
    u.lang = "en-GB";
    u.rate = Number(prefs.Rate);
    u.onend = () => {
      if (id === generation && active) timer = setTimeout(listen, 380);
    };
    u.onerror = () => {
      if (id === generation)
        stop(
          "Read-aloud unavailable. Use your screen reader or phone dictation.",
        );
    };
    try {
      speechSynthesis.speak(u);
    } catch {
      u.onerror();
    }
  } else if (active) listen();
}
function say(text) {
  const words = String(text || "No information available.")
    .trim()
    .split(/\s+/);
  parts = [""];
  position = 0;
  for (const w of words) {
    if (parts.at(-1).length > 195) parts.push("");
    parts[parts.length - 1] += (parts.at(-1) ? " " : "") + w;
  }
  show();
}
function start() {
  if (sending) {
    status("Waiting for Fordy. Microphone off.");
    return;
  }
  if (!recognition) {
    stop(
      "Voice recognition unavailable. Use phone dictation in the question box, or use the buttons.",
    );
    return;
  }
  silence = 0;
  active = true;
  el("Start").textContent = "Speak now";
  status("Starting microphone…");
  listen();
}
function capture() {
  if (!stream || !video.videoWidth) {
    say("Camera is not ready. Say camera to try again.");
    return;
  }
  const canvas = document.createElement("canvas"),
    ratio = Math.min(1, 1024 / Math.max(video.videoWidth, video.videoHeight));
  canvas.width = Math.round(video.videoWidth * ratio);
  canvas.height = Math.round(video.videoHeight * ratio);
  canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
  const url = canvas.toDataURL("image/jpeg", 0.75);
  photo = {
    dataUrl: url,
    base64: url.split(",")[1],
    mimeType: "image/jpeg",
    name: "Field photo",
  };
  stopCamera();
  video.hidden = true;
  image.src = url;
  image.hidden = false;
  panel.querySelector('[data-say="capture"]').hidden = true;
  navigator.vibrate?.([80, 90, 80]);
  review(
    draft ||
      "What can you see in this field photo? Describe visible signs and safe next steps.",
  );
}
async function camera() {
  if (!bridge()?.online()) {
    say(
      "Say sign in and connect to the internet for photo analysis. The camera is off. You can still ask a text question.",
    );
    return;
  }
  stopCamera();
  clearDraft();
  interrupt();
  const id = cameraId;
  status("Allow the rear camera. Microphone paused.");
  try {
    const source = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" } },
      audio: false,
    });
    if (id !== cameraId || !panel.open) {
      source.getTracks().forEach((t) => t.stop());
      return;
    }
    stream = source;
    video.srcObject = stream;
    video.hidden = false;
    el("Photo").hidden = false;
    panel.querySelector('[data-say="capture"]').hidden = false;
    await video.play();
    if (id !== cameraId) return;
    lastCue = "";
    say(
      "Point the back of your phone at the subject, about a hand span away. Hold still. A steady, well-lit frame will be captured automatically. Nothing is sent until you confirm.",
    );
    const canvas = document.createElement("canvas");
    canvas.width = 48;
    canvas.height = 36;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let prior,
      steady = 0,
      attempts = 0;
    function sample() {
      if (id !== cameraId) return;
      if (++attempts > 55) {
        stopCamera();
        say("Camera timed out. No image sent. Say camera to retry.");
        return;
      }
      ctx.drawImage(video, 0, 0, 48, 36);
      const pixels = ctx.getImageData(0, 0, 48, 36).data;
      let brightness = 0,
        motion = 0,
        texture = 0;
      for (let i = 1; i < pixels.length; i += 4) {
        brightness += pixels[i];
        if (prior) motion += Math.abs(prior[i] - pixels[i]);
        if (i > 4) texture += Math.abs(pixels[i] - pixels[i - 4]);
      }
      prior = pixels;
      const cue =
        brightness < 1728 * 45
          ? "Too dark. Move into better light."
          : brightness > 1728 * 230
            ? "Too bright. Turn away from glare."
            : motion > 1728 * 11
              ? "Hold the phone still."
              : texture < 1728 * 3
                ? "Little detail. Adjust distance or angle."
                : "";
      steady = cue ? 0 : steady + 1;
      if (steady >= 4) {
        capture();
        return;
      }
      if (cue && cue !== lastCue && attempts % 5 === 0) {
        lastCue = cue;
        say(cue);
      }
      autoShot = setTimeout(sample, 700);
    }
    autoShot = setTimeout(sample, 9500);
  } catch {
    if (id === cameraId) {
      stopCamera();
      say(
        "Camera unavailable. Allow camera access in your browser or ask a question without a photo.",
      );
    }
  }
}
function review(q, item = null) {
  el("Web").hidden=true;
  record = item;
  reviewedContext = bridge()?.context().id;
  panel.querySelector('[data-say="confirm"]').textContent = item
    ? "Confirm & save"
    : "Confirm & send";
  draft = q.slice(0, 1100);
  el("Input").value = draft;
  el("Confirm").hidden = false;
  say(
    (item
      ? (item.demo ? "Demo only. " : "") +
        "Say confirm to save or cancel. " +
        item.name +
        ". " +
        item.date +
        ". "
      : (photo ? "Photo ready. " : "") + "Say confirm to send, or cancel. ") +
      draft,
  );
  panel.scrollTop = 0;
}
async function submit() {
  if (!draft || !bridge()) {
    say("No draft ready. Ask a question first.");
    return;
  }
  if (reviewedContext !== bridge().context().id) {
    clearDraft();
    return say("Farm changed. Nothing sent. Please start again.");
  }
  const q = draft,
    p = photo,
    item = record;
  interrupt();
  clearDraft();
  sending = true;
  const id = generation;
  status(
    item ? "Saving. Microphone off." : "Waiting for Fordy. Microphone off.",
  );
  try {
    const answer = item
      ? await bridge().record(item)
      : await bridge().ask(q, p);
    if (panel.open && id === generation) {
      el("Web").hidden=Boolean(item || p || bridge().webQuestion()!==q);
      say(answer);
    }
  } catch {
    if (panel.open && id === generation)
      say(
        item
          ? "Unable to verify the save. Check the farm record before retrying."
          : "Could not get a reply. Check your connection and try again.",
      );
  } finally {
    sending = false;
    el("Start").disabled = false;
  }
}
function run(raw) {
  if (sending) {
    status("Waiting for Fordy. Microphone off.");
    return;
  }
  const s = raw
    .toLowerCase()
    .trim()
    .replace(/[.!?]+$/, "")
    .replace(/^(hey )?(fordy|forty|jacs|jacks)[, ]+/, "");
  if (!s) return say("Please repeat your command.");
  if (s === "stop" || s === "stop listening" || s === "quiet") return stop();
  if (s === "exit" || s === "close guide") return exit();
  if (s === "cancel") {
    stopCamera();
    clearDraft();
    say("Cancelled. Nothing sent.");
    return;
  }
  if (s === "search google" || s === "google") {
    if (el("Web").hidden || !bridge()?.webQuestion()) return say("Ask a question first.");
    if (!navigator.onLine) return say("Reconnect to search Google.");
    stop();return bridge().search();
  }
  if (s === "repeat") return show();
  if (s === "next" || s === "previous") {
    position = Math.max(
      0,
      Math.min(parts.length - 1, position + (s === "next" ? 1 : -1)),
    );
    show();
    return;
  }
  if (s === "help")
    return say(
      draft
        ? "Say review to hear the draft again, confirm to submit, or cancel."
        : help,
    );
  if (s === "confirm" || s === "confirm send" || s === "confirm save")
    return submit();
  if (draft && s === "review") return review(draft, record);
  if (s === "capture" || s === "take photo")
    return stream ? capture() : camera();
  if (s === "camera" || s === "retake" || s === "guided field photo")
    return camera();
  if (draft && !/^ask |^change /.test(s))
    return say(
      "Draft waiting. Say review, confirm, cancel, or ask followed by a replacement question.",
    );
  if (
    s === "slower" ||
    s === "faster" ||
    s === "larger text" ||
    s === "smaller text" ||
    s === "high contrast" ||
    s === "normal contrast"
  ) {
    if (s.endsWith("text")) prefs.Scale = s === "larger text" ? "1.6" : "1";
    else if (s.endsWith("contrast")) prefs.Contrast = s === "high contrast";
    else prefs.Rate = s === "slower" ? ".65" : "1.2";
    settings();
    return show();
  }
  if (!bridge())
    return say(
      "Farm tools are loading. If this continues, reconnect and reload.",
    );
  if (s === "sign in" || s === "login") {
    exit();
    window.__AF.openAuth();
    return;
  }
  if (s === "list tools")
    return say("Say open followed by " + names.join(", ") + ".");
  if (s === "summary" || s === "farm summary") return say(bridge().summary());
  if (s === "tasks" || s === "my tasks") return say(bridge().tasks());
  if (s === "last answer")
    return say(bridge().last() || "No previous answer for this farm.");
  if (s === "read page")
    return say(
      (
        document.querySelector("#modalRoot [role=dialog]") ||
        document.getElementById("appMain")
      ).innerText,
    );
  if (s.startsWith("open ")) {
    const index = names.indexOf(
      s
        .slice(5)
        .replace(/^farm /, "")
        .replace(/^gis$/, "map"),
    );
    if (index < 0) return say("Tool not found. Say list tools.");
    exit();
    bridge().go(index === 11 ? "consult" : index);
    return;
  }
  if (stream) return say("Camera on. Say capture or cancel.");

  if (!photo && /^(add task|log expense|record expense)\b/.test(s)) {
    const context = bridge().context();
    if (!context.open) return say("Select an open farm cycle first.");
    if (s.startsWith("add task")) {
      const note = s.slice(8).trim();
      if (!note || note.length > 120)
        return say("Say add task followed by a short note for today.");
      return review("Task for today. " + note, {
        ...context,
        kind: "task",
        note,
      });
    }
    if (
      !/^(log|record) expense (?:of )?\$?\d+(?:\.\d{1,2})? for .{1,50}$/.test(s)
    )
      return say(
        "Say log expense, the amount in digits, then for and the item.",
      );
    const expense = parseVoiceCommand(s);
    if (expense.type !== "log_expense")
      return say("Expense not recognized. No changes made.");
    return review(
      "Cash expense " +
        context.currency +
        " " +
        expense.amount.toFixed(2) +
        " for " +
        expense.category +
        ".",
      { ...context, ...expense, kind: "expense" },
    );
  }
  review(raw.replace(/^(ask (fordy )?|change )/i, "").trim() || raw);
}
function exit() {
  el("Web").hidden=true;
  stop();
  clearDraft();
  parts = [intro];
  position = 0;
  el("Text").textContent = "";
  panel.close();
  if (origin?.isConnected) origin.focus();
}
function open() {
  if (panel.open) return;
  origin = document.activeElement;
  bridge()?.prepare();
  panel.showModal();
  panel.scrollTop = 0;
  el("Text").textContent = intro;
  status(
    recognition
      ? "Microphone off"
      : "Use buttons or phone dictation. Speech recognition unavailable.",
  );
  el("Start").focus();
}
window.openVoiceFarm = open;
el("Launch").onclick = open;
el("Close").onclick = exit;
el("Stop").onclick = () => stop();
el("Start").onclick = start;
panel.oncancel = (e) => {
  e.preventDefault();
  exit();
};
for (const name of names) {
  const button = document.createElement("button");
  button.dataset.say = "open " + name;
  button.textContent = "Open " + name;
  el("Tools").append(button);
}
panel.addEventListener("click", (e) => {
  if (e.target.dataset.say) run(e.target.dataset.say);
});
el("Form").onsubmit = (e) => {
  e.preventDefault();
  const value = el("Input").value.trim();
  if (value) {
    if (value !== draft) draft = "";
    run(value);
  }
};
el("Input").onfocus = () => {
  if (active && !stream) stop();
};
el("Input").oninput = () => {
  draft = "";
  el("Confirm").hidden = true;
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden && panel.open) stop();
});
window.addEventListener("pagehide", () => {
  if (panel.open) exit();
});
const params = new URLSearchParams(location.search);
if (
  params.get("view") === "voice" ||
  (prefs.Default && location.hash !== "#askPublic" && !location.search.replace(/^\?source=pwa$/, ""))
)
  open();
