export const UNKNOWN_CLIENT_ADDRESS = "unknown";

const IPV4 = /^(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
const IPV6 = /^[0-9a-f:]{2,64}$/i;

type SlidingWindowOptions = {
  windowMs: number;
  maxEvents: number;
  maxKeys: number;
};

export function isPlausibleIp(value: string) {
  if (IPV4.test(value)) return true;
  if (!value.includes(":") || !IPV6.test(value)) return false;
  return value.split("::").length <= 2;
}

export function clientAddressFrom(input: {
  trustProxyHeaders: boolean;
  forwardedFor: string | null;
  realIp: string | null;
  socketAddress: string | null | undefined;
}) {
  if (input.trustProxyHeaders) {
    const realIp = input.realIp?.trim() ?? "";
    if (isPlausibleIp(realIp)) return realIp;
    const forwardedFor = input.forwardedFor?.split(",")[0]?.trim() ?? "";
    if (isPlausibleIp(forwardedFor)) return forwardedFor;
  }

  const socketAddress = input.socketAddress?.trim() ?? "";
  if (isPlausibleIp(socketAddress)) return socketAddress;
  return UNKNOWN_CLIENT_ADDRESS;
}

export function createSlidingWindowLimiter({ windowMs, maxEvents, maxKeys }: SlidingWindowOptions) {
  const eventsByKey = new Map<string, number[]>();

  return {
    isLimited(key: string, now = Date.now()) {
      const recentEvents = (eventsByKey.get(key) ?? []).filter(
        (timestamp) => now - timestamp < windowMs,
      );
      const limited = recentEvents.length >= maxEvents;
      if (!limited) recentEvents.push(now);

      eventsByKey.delete(key);
      eventsByKey.set(key, recentEvents);
      while (eventsByKey.size > maxKeys) {
        const oldestKey = eventsByKey.keys().next().value;
        if (oldestKey === undefined) break;
        eventsByKey.delete(oldestKey);
      }
      return limited;
    },
  };
}
