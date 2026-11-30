export function demoClientEmail(id: string) {
  return `${id}@demo.bbt.invalid`;
}

export function isDemoClient(client: { id: string; email: string }) {
  return client.email === demoClientEmail(client.id);
}
