// Filter viewer: macro-F1 per backbone from Lab 02's saved outputs
const F1 = {
  none:     { "EfficientNet-B0": 57.4, ResNet18: 53.2, ResNet50: 55.5 },
  average:  { "EfficientNet-B0": 55.8, ResNet18: 56.5, ResNet50: 56.7 },
  gaussian: { "EfficientNet-B0": 54.7, ResNet18: 56.9, ResNet50: 54.9 },
  median:   { "EfficientNet-B0": 57.1, ResNet18: 57.8, ResNet50: 59.9 },
  sharpen:  { "EfficientNet-B0": 56.4, ResNet18: 58.2, ResNet50: 54.2 },
  sobel:    { "EfficientNet-B0": 43.4, ResNet18: 41.0, ResNet50: 39.3 },
};
const v = document.getElementById("viewer");
if (v) {
  const [under, over] = v.querySelectorAll(".stage img"), range = v.querySelector("input");
  const base = under.src.replace(/[^/]+$/, "");
  let filter = "sobel", lesion = "melanoma";
  const press = (sel, el) => v.querySelectorAll(sel).forEach(b => b.setAttribute("aria-pressed", b === el));
  const draw = () => {
    under.src = `${base}${lesion}-none.webp`;
    over.src = `${base}${lesion}-${filter}.webp`;
    v.querySelector("[data-tag]").textContent = filter[0].toUpperCase() + filter.slice(1);
    v.querySelectorAll(".row").forEach(r => {
      const a = F1.none[r.dataset.m], b = F1[filter][r.dataset.m], d = b - a;
      r.style.setProperty("--b", b);
      r.querySelector("output").innerHTML = `${b.toFixed(1)} <small>${d < 0 ? "−" : "+"}${Math.abs(d).toFixed(1)}</small>`;
    });
  };
  v.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; press("[data-f]", b); draw(); });
  v.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { lesion = b.dataset.l; press("[data-l]", b); draw(); });
  range.oninput = () => { v.classList.add("touched"); v.style.setProperty("--cut", range.value + "%"); };
}

document.querySelectorAll("[data-copy]").forEach(b => b.onclick = async () => {
  await navigator.clipboard.writeText(b.parentElement.querySelector("code").textContent);
  b.textContent = "Copied"; setTimeout(() => b.textContent = "Copy", 1500);
});

// Click a figure to see it full size; without JS the link opens the image
document.querySelectorAll("[data-zoom]").forEach(a => a.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const d = document.createElement("dialog"), img = a.querySelector("img").cloneNode(), x = document.createElement("button");
  img.loading = "eager"; x.textContent = "Close"; d.className = "zoom"; d.append(x, img);
  d.onclick = () => d.close(); d.onclose = () => { d.remove(); a.focus(); };
  document.body.append(d); d.showModal();
});
