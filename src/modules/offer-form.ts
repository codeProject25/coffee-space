function setFieldError(input: HTMLInputElement, hasError: boolean): void {
  const errorId = input.getAttribute("aria-describedby");
  const error = errorId ? document.getElementById(errorId) : null;

  if (hasError) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
  input.closest(".field")?.classList.toggle("is-invalid", hasError);
  if (error) error.hidden = !hasError;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function createCode(): string {
  const number = Math.floor(1000 + Math.random() * 9000);
  return `CS-${number}`;
}

export function initOfferForm(): void {
  const form = document.querySelector<HTMLFormElement>(".offer-form");
  const status = form?.querySelector<HTMLElement>(".offer-form__status");
  const voucher = document.querySelector<HTMLElement>(".voucher");
  if (!form || !status || !voucher) return;

  const nameInput = form.querySelector<HTMLInputElement>("#offer-name");
  const emailInput = form.querySelector<HTMLInputElement>("#offer-email");
  const voucherTitle = voucher.querySelector<HTMLElement>(".voucher__title");
  const voucherName = voucher.querySelector<HTMLElement>(".voucher__name");
  const voucherDate = voucher.querySelector<HTMLTimeElement>(".voucher__date");
  const voucherCode = voucher.querySelector<HTMLElement>(".voucher__code");
  const resetButton = voucher.querySelector<HTMLButtonElement>(".voucher__reset");

  const showVoucher = (): void => {
    const name = nameInput?.value.trim() ?? "";
    const today = new Date();

    if (voucherName) voucherName.textContent = name ? `, ${name}` : "";
    if (voucherDate) {
      voucherDate.textContent = formatDate(today);
      voucherDate.dateTime = today.toLocaleDateString("en-CA");
    }
    if (voucherCode) voucherCode.textContent = createCode();

    form.hidden = true;
    voucher.hidden = false;
    voucherTitle?.focus();
  };

  resetButton?.addEventListener("click", () => {
    form.reset();
    status.textContent = "";
    voucher.hidden = true;
    form.hidden = false;
    emailInput?.focus();
  });

  const requiredInputs = form.querySelectorAll<HTMLInputElement>("input[required]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let invalidCount = 0;
    requiredInputs.forEach((input) => {
      const hasError = !input.checkValidity();
      setFieldError(input, hasError);
      if (hasError) invalidCount += 1;
    });

    if (invalidCount > 0) {
      status.textContent =
        invalidCount === 1
          ? "Please fix 1 field above."
          : `Please fix ${invalidCount} fields above.`;
      form.querySelector<HTMLInputElement>(":invalid")?.focus();
      return;
    }

    showVoucher();
  });

  form.addEventListener("input", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    if (input.hasAttribute("aria-invalid") && input.checkValidity()) {
      setFieldError(input, false);
    }
  });
}
