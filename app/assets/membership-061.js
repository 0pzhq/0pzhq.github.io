// Presentation only: callers supply their authoritative enrolment state.
export function renderMembership061(element, member, detail = "") {
  if (!element) return;
  let label = element.querySelector(".oz061-membership-label");
  if (!label) {
    label = document.createElement("span");
    label.className = "oz061-membership-label";
    label.setAttribute("aria-hidden", "true");
    element.prepend(label);
  }
  const text = member ? "MEMBER" : "VISIT";
  label.textContent = text;
  element.classList.add("oz061-membership");
  element.classList.toggle("oz061-member", !!member);
  // The original eye used active for transport state; here it denotes membership.
  element.classList.toggle("active", !!member);
  element.dataset.membership = member ? "member" : "visit";
  element.setAttribute("aria-label", detail ? text + " · " + detail : text);
  element.title = detail ? text + " · " + detail : text;
  element.querySelector("svg")?.setAttribute("aria-hidden", "true");
}

/* OZ resource 061 */
