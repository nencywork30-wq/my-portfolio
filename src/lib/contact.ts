export const contactLimits = { name: 100, email: 254, message: 1500 };

export function readContactFields(data: Record<string, unknown>) {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || name.length > contactLimits.name || /[\r\n]/.test(name) ||
      email.length > contactLimits.email || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ||
      !message || message.length > contactLimits.message) return null;

  return { name, email, message };
}
