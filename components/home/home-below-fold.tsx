import { About } from "@/components/sections/about";
import { CaseStudies } from "@/components/sections/case-studies";
import { ClientWorks } from "@/components/sections/client-works";
import { Contact } from "@/components/sections/contact";
import { FAQ } from "@/components/sections/faq";
import { TrustVerification } from "@/components/sections/trust-verification";
import { SocialProofStrip } from "@/components/marketing/social-proof-strip";
import { DEFAULT_MARKET, type Market } from "@/lib/market";

/** Homepage sales journey: proof, value, trust, FAQ, contact (server-rendered). */
export function HomeBelowFold({
  market = DEFAULT_MARKET,
}: {
  market?: Market;
}) {
  return (
    <>
      <ClientWorks />
      <About />
      <CaseStudies limit={2} />
      <section className="clykur-story-section border-t border-foreground/[0.05] py-10 md:py-14">
        <div className="clykur-story-shell">
          <SocialProofStrip market={market} />
        </div>
      </section>
      <TrustVerification />
      <FAQ variant="home" />
      <Contact />
    </>
  );
}
