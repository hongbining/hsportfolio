import { Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Section } from "@/components/section"
import { Reveal } from "@/components/motion/reveal"
import { SectionHeading } from "@/components/section-heading"
import { siteConfig } from "@/lib/site-config"

export function ContactCta() {
  return (
    <Section id="contact" labelledBy="contact-heading">
      <div className="rounded-2xl border border-border bg-muted/30 px-6 py-12 sm:px-12 sm:py-16">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <SectionHeading
            id="contact-heading"
            align="center"
            eyebrow="연락처"
            title="신뢰할 수 있는 무언가를 함께 만들어요."
            description={
              <>
                확장이 필요한 시스템, 한 단계 끌어올릴 팀, 또는 채용할 자리가
                있으신가요?
                <br />
                편하게 연락 주세요.
              </>
            }
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="xl">
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="size-4" aria-hidden="true" />
                이메일 보내기
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
