import { ArrowRight, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

const newsletterUsername = 'orbitalscar';

export function SignalSignup() {
  return (
    <form
      className="signal-signup"
      action={`https://buttondown.com/api/emails/embed-subscribe/${newsletterUsername}`}
      method="post"
    >
      <input type="hidden" name="embed" value="1" />
      <Field>
        <FieldLabel htmlFor="signal-email" className="sr-only">
          Email address
        </FieldLabel>
        <div className="signal-form-row">
          <Input
            id="signal-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            aria-describedby="signal-note"
            required
          />
          <Button type="submit" size="lg" className="signal-submit">
            Join the signal
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <FieldDescription id="signal-note" className="signal-note">
          <ShieldCheck aria-hidden="true" />
          Occasional, spoiler-free transmissions. Confirm by email, unsubscribe anytime.
          <a href="/privacy">Privacy</a>
        </FieldDescription>
      </Field>
    </form>
  );
}
