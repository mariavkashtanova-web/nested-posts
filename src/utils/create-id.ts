export function createId(): string {
  return '_' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}
