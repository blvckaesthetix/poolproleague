import { useState } from "react";
import { UserPlus, CheckCircle2 } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";

export function RegistrationPage() {
  const [formData, setFormData] = useState({
    name: "",
    team: "",
    email: "",
    phone: "",
    paymentReference: "",
    agreeToTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Require agreement to terms
    if (!formData.agreeToTerms) {
      setError("You must agree to the PoolProLeague rules and terms to register.");
      setIsSubmitting(false);
      return;
    }

    // Build payload (treat empty team as Solo - <name>)
    const payload = {
      ...formData,
      tournamentId: "PPL-001",
      team: formData.team && formData.team.trim() !== "" ? formData.team : `Solo - ${formData.name || 'Player'}`,
      agreeToTerms: !!formData.agreeToTerms,
    };

    try {
// Use env-backed Supabase config
      import('../../utils/supabase/info').then(({ PROJECT_ID, PUBLIC_ANON_KEY }) => {
        return fetch(`https://${PROJECT_ID}.supabase.co/functions/v1/make-server-69541524/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${PUBLIC_ANON_KEY}`
          },
          body: JSON.stringify(payload)
        });
      }).then(async (r: any) => {
        const data = await r.json();
        if (!r.ok) {
          setError(data?.error || "Registration failed");
          return;
        }

        // Success: open WhatsApp with prefilled message (rest of flow unchanged)
        const messageLines = [
          "PoolProLeague Registration",
          `Name: ${payload.name}`,
          `Team: ${payload.team}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone}`,
          ...(payload.paymentReference && payload.paymentReference.trim() !== "" ? [`Payment Ref: ${payload.paymentReference}`] : []),
          "",
          "For enquiries call: +27 77 443 6682"
        ];

        const message = messageLines.join('\n');
        const whatsappNumber = "27693930191"; // +27 69 393 0191
        const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        try {
          window.open(waUrl, "_blank");
        } catch (err) {
          window.location.href = waUrl;
        }

        setSubmitted(true);
        setFormData({ name: "", team: "", email: "", phone: "", paymentReference: "", agreeToTerms: false });
      }).catch((error) => {
        console.error("Error submitting registration:", error);
        setError("Failed to submit registration");
      }).finally(() => setIsSubmitting(false));

      // Exit early - rest of function replaced by async chain above

      const data = await response.json();

      if (!response.ok) {
        setError(data?.error || "Registration failed");
        return;
      }

      // Success: open WhatsApp with prefilled message
      const messageLines = [
        "PoolProLeague Registration",
        `Name: ${payload.name}`,
        `Team: ${payload.team}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        ...(payload.paymentReference && payload.paymentReference.trim() !== "" ? [`Payment Ref: ${payload.paymentReference}`] : []),
        "",
        "For enquiries call: +27 77 443 6682"
      ];

      const message = messageLines.join('\n');
      const whatsappNumber = "27693930191"; // +27 69 393 0191
      const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      try {
        window.open(waUrl, "_blank");
      } catch (err) {
        window.location.href = waUrl;
      }

      setSubmitted(true);
      setFormData({ name: "", team: "", email: "", phone: "", paymentReference: "" });
    } catch (error) {
      console.error("Error submitting registration:", error);
      setError("Failed to submit registration");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
          <UserPlus className="w-5 h-5 text-primary" />
          <span className="text-sm text-primary" style={{ fontWeight: 600 }}>Tournament Registration</span>
        </div>
        <h2 className="text-3xl mb-3" style={{ fontWeight: 700 }}>Register to secure your spot</h2>
        <p className="text-muted-foreground">
          Register to secure your spot in the upcoming tournament
        </p>
        <div className="mt-2 text-sm text-muted-foreground">
          <strong>Teams:</strong> 16 total · <strong>Team size:</strong> 1–2 players · <strong>Solo registration:</strong> Allowed — solo players compete as a full team (one player per match)
        </div>

        <div className="mt-6">
          <div className="border border-border rounded-lg p-4 bg-muted/5">
            <h4 id="tournament-rules" className="text-sm mb-2" style={{ fontWeight: 700 }}>Tournament Rules (Summary)</h4>
            <ul className="text-sm list-disc list-inside text-muted-foreground space-y-1">
              <li><strong>Format:</strong> Pool</li>
              <li><strong>Teams:</strong> 16 teams total</li>
              <li><strong>Team size:</strong> 1–2 players</li>
              <li><strong>Match play:</strong> Before each match, teams nominate <strong>one player</strong> to play the entire match; no mid-match switching is allowed.</li>
              <li><strong>Scoring:</strong> Standard pool scoring — 1 point per game win; tie-breaker = total balls potted / rack count</li>
              <li><strong>Admin control:</strong> Bracket results are posted by admins. Bracket is presentation-only for Season 1.</li>
            </ul>
            <div className="mt-3 p-3 rounded bg-yellow-50 text-sm" style={{ fontWeight: 700 }}>
              Rule Highlight: Teams must select the player for each match before the game starts. Solo players play the full match themselves.
            </div>

            <div className="mt-4 border-t pt-4">
              <h5 className="text-sm mb-2" style={{ fontWeight: 700 }}>Fouls &amp; Advanced Play</h5>
              <ol className="text-sm list-decimal list-inside text-muted-foreground space-y-2">
                <li>
                  <strong>Cue Ball Scratch:</strong>
                  <div className="text-sm text-muted-foreground">If the cue ball is pocketed or jumps off the table, it is a <strong>foul</strong>. Opponent receives <strong>ball in hand anywhere on the table</strong>.</div>
                </li>

                <li>
                  <strong>8-Ball Fouls:</strong>
                  <div className="text-sm text-muted-foreground">Pocketing the 8-ball <strong>before clearing your group</strong> results in <strong>loss of the rack</strong>. Pocketing the 8-ball on a <strong>foul</strong> (cue ball scratch, wrong ball first, or other foul) results in <strong>loss of the rack</strong>.</div>
                </li>

                <li>
                  <strong>Wrong Ball First:</strong>
                  <div className="text-sm text-muted-foreground">Players must hit one of their designated balls first. Hitting an opponent’s ball or the 8-ball first (when it’s not allowed) is a <strong>foul</strong>.</div>
                </li>

                <li>
                  <strong>Cushion Rule:</strong>
                  <div className="text-sm text-muted-foreground">After striking the object ball, at least <strong>one ball must contact a cushion or be pocketed</strong>. Failure to do so is a <strong>foul</strong>.</div>
                </li>

                <li>
                  <strong>Other Fouls:</strong>
                  <div className="text-sm text-muted-foreground">Jumping the cue ball off the table; touching balls with anything other than the cue tip; playing out of turn.</div>
                </li>
              </ol>

              <div className="mt-3 p-3 rounded bg-yellow-50 text-sm" style={{ fontWeight: 700 }}>
                <strong>Player Selection Rule:</strong> Before each match, teams nominate <strong>one player</strong> to play the entire match. No mid-match switching is allowed. Solo players compete as a full team and play all shots themselves.
              </div>

              <div className="mt-4 border border-border rounded-lg p-4 bg-muted/5">
                <h5 className="text-sm mb-2" style={{ fontWeight: 700 }}>Legal &amp; Agreement — PoolProLeague Season 1</h5>
                <p className="text-sm text-muted-foreground">By registering for PoolProLeague Season 1, each participant agrees to the following terms and conditions:</p>
                <ol className="text-sm list-decimal list-inside text-muted-foreground space-y-2 mt-2">
                  <li>
                    <strong>Acceptance of Rules</strong>
                    <div className="text-sm text-muted-foreground">All players agree to abide by the official PoolProLeague rules, including match play, fouls, scoring, and player selection rules. Tournament results posted by admins are <strong>final and binding</strong>.</div>
                  </li>

                  <li>
                    <strong>Liability Waiver</strong>
                    <div className="text-sm text-muted-foreground">Participants enter the tournament <strong>at their own risk</strong>. PoolProLeague and its organizers are <strong>not responsible</strong> for injuries, lost property, or any disputes between participants.</div>
                  </li>

                  <li>
                    <strong>Eligibility &amp; Conduct</strong>
                    <div className="text-sm text-muted-foreground">Teams must comply with team size rules (1–2 players). Solo entries are allowed but must play all shots themselves. Any misconduct, cheating, or disruptive behavior may result in <strong>disqualification</strong> at the discretion of the organizers.</div>
                  </li>

                  <li>
                    <strong>Data &amp; Privacy</strong>
                    <div className="text-sm text-muted-foreground">Personal information collected during registration (name, email, phone, payment info) is used solely for tournament administration and is <strong>not shared with third parties</strong>, except for processing payments or official tournament administration. Participants can request deletion of their personal data by contacting <a className="underline" href="mailto:poolproleague@gmail.com">poolproleague@gmail.com</a>.</div>
                  </li>

                  <li>
                    <strong>Payment &amp; Refunds</strong>
                    <div className="text-sm text-muted-foreground">Entry fees are <strong>non-refundable</strong> once registration is complete. Payments are accepted via the platform’s designated methods only.</div>
                  </li>

                  <li>
                    <strong>Media &amp; Intellectual Property</strong>
                    <div className="text-sm text-muted-foreground">Photos, videos, and other media captured during the tournament may be used by PoolProLeague for promotional purposes. Participants waive any claim to compensation for tournament-related media usage.</div>
                  </li>

                  <li>
                    <strong>Acknowledgment &amp; Agreement</strong>
                    <div className="text-sm text-muted-foreground">By submitting registration, participants <strong>acknowledge that they have read, understood, and agree to all tournament rules, terms, and conditions</strong>.</div>
                  </li>
                </ol>
              </div>
            </div> 
          </div>
        </div>
      </div>

      {submitted && (
        <Card className="border-primary bg-primary/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-primary">
              <CheckCircle2 className="w-6 h-6" />
              <div>
                <p style={{ fontWeight: 700 }}>Registration Submitted Successfully!</p>
                <p className="text-sm text-muted-foreground">We'll contact you with tournament details soon.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-4">
            <div className="text-sm text-red-700" style={{ fontWeight: 700 }}>{error}</div>
          </CardContent>
        </Card>
      )}

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Player Information</CardTitle>
          <CardDescription>
            Please fill in your details. All fields are required for tournament registration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="team">Team Name (Optional)</Label>
              <Input
                id="team"
                name="team"
                value={formData.team}
                onChange={handleChange}
                placeholder="Enter your team name if applicable"
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="bg-white"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+27 77 443 6682"
                required
                className="bg-white"
              />
            </div>
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <h4 className="text-sm" style={{ fontWeight: 700 }}>Tournament Details — Season 1 (PPL-001)</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Entry Fee:</span>
                  <p style={{ fontWeight: 700 }} className="text-primary">R300 (per team)</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Max Teams:</span>
                  <p style={{ fontWeight: 700 }}>16</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Dates:</span>
                  <p style={{ fontWeight: 700 }}>Jan 1–2, 2026</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <p style={{ fontWeight: 700 }} className="text-accent">Ga-Mmalebati, Segoreng, Mentz</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Prizes:</span>
                  <p style={{ fontWeight: 700 }} className="text-accent">1st R2000 · 2nd R1000</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground mt-2"><strong>Format:</strong> Pool · <strong>Match play:</strong> Teams nominate one player per match (no mid-match switching). Solo players play the full match themselves.</p>
                </div>
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>For enquiries call: <strong>+27 77 443 6682</strong></p>
            </div>

            <div className="mt-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={formData.agreeToTerms}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeToTerms: !!checked }))}
                  aria-label="Agree to PoolProLeague terms"
                />
                <label className="text-sm text-muted-foreground">I have read and agree to the <a href="#tournament-rules" className="underline">PoolProLeague Season 1 rules, terms, and conditions</a>.</label>
              </div>
              {(!formData.agreeToTerms && error) && (
                <div className="text-xs text-red-700 mt-2" style={{ fontWeight: 700 }}>{error}</div>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 mr-2" />
                  Send via WhatsApp
                </>
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              By registering, you agree to the tournament rules and regulations.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
