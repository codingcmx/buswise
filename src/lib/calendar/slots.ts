export async function getAvailableSlots(businessId: string) {
  // Mock data: return slots for tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split('T')[0];

  return [
    { start: `${dateStr}T09:00:00`, end: `${dateStr}T10:00:00` },
    { start: `${dateStr}T10:00:00`, end: `${dateStr}T11:00:00` },
    { start: `${dateStr}T14:00:00`, end: `${dateStr}T15:00:00` },
    { start: `${dateStr}T16:00:00`, end: `${dateStr}T17:00:00` },
  ];
}
