import {
  colorRoles, contrastResults, decodePalette, displayRatio, encodePalette,
  normalizeHex, paletteDeclarations, presets,
} from "../lib/contrast-studio";

document.addEventListener("astro:page-load", () => {
  const studio = document.querySelector<HTMLElement>("[data-contrast-studio]");
  if (!studio) return;

  const paletteControls = studio.querySelector<HTMLFieldSetElement>("[data-palette-controls]")!;
  const preview = studio.querySelector<HTMLElement>("[data-preview]")!;
  const presetButtons = studio.querySelectorAll<HTMLButtonElement>("[data-preset]");
  const rows = studio.querySelectorAll<HTMLTableRowElement>("[data-result]");
  const css = studio.querySelector<HTMLElement>("[data-css]")!;
  const status = studio.querySelector<HTMLElement>("[data-status]")!;
  const shareFallback = studio.querySelector<HTMLDivElement>("[data-share-fallback]")!;
  const shareInput = studio.querySelector<HTMLInputElement>("[data-share-url]")!;
  const colors = colorRoles.map(([role, label]) => ({
    role, label,
    hex: studio.querySelector<HTMLInputElement>(`#hex-${role}`)!,
    picker: studio.querySelector<HTMLInputElement>(`#picker-${role}`)!,
    error: studio.querySelector<HTMLElement>(`#error-${role}`)!,
  }));

  let palette = decodePalette(new URLSearchParams(window.location.search).get("palette")) ?? { ...presets[0].colors };

  function render() {
    preview.style.cssText = paletteDeclarations(palette).join("");
    const results = contrastResults(palette);
    results.forEach(({ ratio, grade, passes }, index) => {
      const row = rows.item(index);
      row.querySelector("[data-ratio]")!.textContent = displayRatio(ratio);
      const gradeLabel = row.querySelector<HTMLElement>("[data-grade]")!;
      gradeLabel.textContent = grade;
      gradeLabel.dataset.pass = String(passes);
    });
    const active = encodePalette(palette);
    presets.forEach(({ colors }, index) => {
      presetButtons.item(index).setAttribute("aria-pressed", String(active === encodePalette(colors)));
    });
    css.textContent = `:root {\n  ${paletteDeclarations(palette).join("\n  ")}\n}`;
    if (!shareFallback.hidden) shareInput.value = shareUrl();
  }

  function shareUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("palette", encodePalette(palette));
    url.hash = "";
    return url.href;
  }

  function announce(label: string) {
    const results = contrastResults(palette);
    const passes = results.filter(result => result.passes).length;
    status.textContent = `${label}. ${passes} of ${results.length} text pairs pass AA for normal text.`;
  }

  function clearError(hex: HTMLInputElement, error: HTMLElement) {
    hex.removeAttribute("aria-invalid");
    error.hidden = true;
  }

  function resetFields() {
    colors.forEach(({ role, hex, picker, error }) => {
      hex.value = palette[role];
      picker.value = palette[role];
      clearError(hex, error);
    });
  }

  colors.forEach(({ role, label, hex, picker, error }) => {
    hex.addEventListener("input", () => {
      const color = normalizeHex(hex.value);
      if (!color) return;
      clearError(hex, error);
      palette[role] = color;
      picker.value = color;
      render();
    });

    function commitHex() {
      const color = normalizeHex(hex.value);
      if (!color) {
        hex.setAttribute("aria-invalid", "true");
        error.hidden = false;
        status.textContent = `${label} needs a six-digit hex value.`;
        return;
      }
      clearError(hex, error);
      hex.value = color;
      picker.value = color;
      palette[role] = color;
      render();
      announce(`${label} updated`);
    }

    hex.addEventListener("change", commitHex);
    hex.addEventListener("keydown", event => {
      if (event.key === "Enter") commitHex();
      if (event.key === "Escape") {
        hex.value = palette[role];
        clearError(hex, error);
      }
    });
    picker.addEventListener("input", () => {
      const color = normalizeHex(picker.value);
      if (!color) return;
      palette[role] = color;
      hex.value = color;
      clearError(hex, error);
      render();
    });
    picker.addEventListener("change", () => announce(`${label} updated`));
  });

  presets.forEach(({ name, colors }, index) => {
    presetButtons.item(index).addEventListener("click", () => {
      palette = { ...colors };
      resetFields();
      render();
      announce(`${name} palette applied`);
    });
  });

  async function copy(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  studio.querySelector("[data-copy-css]")?.addEventListener("click", async () => {
    const copied = await copy(css.textContent ?? "");
    if (!copied) (css.closest("details") as HTMLDetailsElement).open = true;
    status.textContent = copied ? "CSS variables copied." : "Select and copy the CSS variables below.";
  });
  studio.querySelector("[data-copy-link]")?.addEventListener("click", async () => {
    const copied = await copy(shareUrl());
    shareFallback.hidden = copied;
    if (!copied) {
      shareInput.value = shareUrl();
      shareInput.focus();
      shareInput.select();
    }
    status.textContent = copied ? "Palette link copied." : "Select and copy the palette link.";
  });

  resetFields();
  render();
  studio.querySelector<HTMLElement>("[data-edit-help]")!.hidden = true;
  paletteControls.disabled = false;
  studio.querySelectorAll<HTMLButtonElement>("[data-copy-css], [data-copy-link]").forEach(button => {
    button.disabled = false;
  });
});
