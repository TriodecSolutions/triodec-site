import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { COOKIE_PREFERENCES_EVENT, readClientConsent, subscribeConsent } from "@/lib/consent";
import { applyConsentChoice, tawkIds } from "@/lib/consent-client";
import { googleMeasurementId } from "@/lib/seo";

const focusRing =
  "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const choiceButton = `h-10 flex-1 rounded-full bg-primary px-4 text-primary-foreground hover:bg-primary/90 ${focusRing}`;

type CookieInfo = { name: string; purpose: string; duration: string };

const essentialCookies: CookieInfo[] = [
  {
    name: "td_consent",
    purpose: "Stores your choice, the policy version, and the date.",
    duration: "Lasts 180 days.",
  },
];

const analyticsCookies: CookieInfo[] = [
  {
    name: "td_vid",
    purpose: "Recognizes this browser on a return visit.",
    duration: "Lasts 180 days.",
  },
  {
    name: "td_sid",
    purpose: "Groups the pages you view in one visit.",
    duration: "Lasts 30 minutes after your last activity.",
  },
  ...(googleMeasurementId()
    ? [
        {
          name: "_ga, _ga_*",
          purpose: "Google Analytics visitor and session data.",
          duration: "Last up to 2 years.",
        },
      ]
    : []),
  ...(tawkIds()
    ? [
        {
          name: "Tawk.to cookies",
          purpose: "Keep your live chat conversation connected.",
          duration: "Duration is set by Tawk.to.",
        },
      ]
    : []),
];

function analyticsSummary() {
  const extras = [
    googleMeasurementId() ? "Google Analytics" : "",
    tawkIds() ? "Tawk.to live chat" : "",
  ].filter(Boolean);
  const base = "Records which pages you visit, how you reached the site, and your device type.";
  return extras.length > 0 ? `${base} Also turns on ${extras.join(" and ")}.` : base;
}

function useConsent() {
  return useSyncExternalStore(subscribeConsent, readClientConsent, () => null);
}

function CookieList({ cookies }: { cookies: CookieInfo[] }) {
  return (
    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-deep/70">
      {cookies.map((cookie) => (
        <li key={cookie.name}>
          <span className="font-medium text-ink-deep">{cookie.name}</span>: {cookie.purpose}{" "}
          {cookie.duration}
        </li>
      ))}
    </ul>
  );
}

export function CookieConsent() {
  const consent = useConsent();
  const [ready, setReady] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setReady(true);
    const open = () => {
      opener.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAnalyticsDraft(readClientConsent()?.analytics === true);
      setPrefsOpen(true);
    };
    window.addEventListener(COOKIE_PREFERENCES_EVENT, open);
    return () => window.removeEventListener(COOKIE_PREFERENCES_EVENT, open);
  }, []);

  const showBanner = ready && consent === null && !prefsOpen;

  function choose(analytics: boolean) {
    void applyConsentChoice(analytics);
    setPrefsOpen(false);
  }

  return (
    <>
      {showBanner ? (
        <section
          aria-labelledby="cookie-consent-title"
          className="fixed inset-x-4 bottom-24 z-[65] rounded-xl border border-[color:var(--border)] bg-white p-4 shadow-[0_18px_50px_-24px_rgba(2,18,78,0.45)] md:inset-x-auto md:bottom-5 md:left-5 md:w-[26rem] md:p-5"
        >
          <h2
            id="cookie-consent-title"
            className="font-display text-base font-semibold text-ink-deep"
          >
            Cookies on this site
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-deep/75">
            We use one essential cookie to remember your choice. With your permission, analytics
            cookies help us understand how visitors use this site. You can change your choice at any
            time from the footer.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button type="button" className={choiceButton} onClick={() => choose(true)}>
              Accept All
            </Button>
            <Button type="button" className={choiceButton} onClick={() => choose(false)}>
              Reject Non-Essential
            </Button>
          </div>
          <Button
            type="button"
            variant="link"
            className={`mt-2 h-9 w-full rounded-full text-ink-deep underline underline-offset-4 ${focusRing}`}
            onClick={() => {
              opener.current = null;
              setAnalyticsDraft(false);
              setPrefsOpen(true);
            }}
          >
            Manage Preferences
          </Button>
        </section>
      ) : null}

      <Dialog open={prefsOpen} onOpenChange={setPrefsOpen}>
        <DialogContent
          overlayClassName="z-[80] bg-black/50"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus();
          }}
          className="z-[80] max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border-[color:var(--border)] bg-white p-6 text-ink-deep sm:rounded-xl"
        >
          <DialogHeader className="text-left">
            <DialogTitle className="font-display text-ink-deep">Cookie preferences</DialogTitle>
            <DialogDescription className="text-ink-deep/75">
              Essential cookies stay on. Analytics stays off until you turn it on. You can change
              this later from Cookie Preferences in the footer.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <section className="rounded-md border border-[color:var(--border)] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Label htmlFor="consent-essential" className="text-ink-deep">
                    Essential
                  </Label>
                  <p className="mt-1 text-sm text-ink-deep/70">
                    Remembers whether you accepted or rejected analytics. Always on.
                  </p>
                </div>
                <Switch id="consent-essential" aria-label="Essential" checked disabled />
              </div>
              <CookieList cookies={essentialCookies} />
            </section>

            <section className="rounded-md border border-[color:var(--border)] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Label htmlFor="consent-analytics" className="text-ink-deep">
                    Analytics
                  </Label>
                  <p className="mt-1 text-sm text-ink-deep/70">{analyticsSummary()}</p>
                </div>
                <Switch
                  id="consent-analytics"
                  aria-label="Analytics"
                  className="data-[state=unchecked]:bg-ink-deep/40"
                  checked={analyticsDraft}
                  onCheckedChange={setAnalyticsDraft}
                />
              </div>
              <CookieList cookies={analyticsCookies} />
            </section>
          </div>

          <DialogFooter className="gap-2 sm:justify-between">
            <Button
              type="button"
              variant="outline"
              className={`rounded-full ${focusRing}`}
              onClick={() => setPrefsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className={`rounded-full ${focusRing}`}
              onClick={() => choose(analyticsDraft)}
            >
              Save preferences
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
