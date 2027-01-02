import { headers } from "next/headers";
import { Page } from "@/components/page";
import { Btn } from "@/components/ui/primitives";
import { ui } from "@/content/ui";
import { href, type Lang } from "@/lib/routes";

export default async function NotFound() {
  const path = (await headers()).get("x-pathname") ?? "";
  const lang: Lang = /^\/en(\/|$)/.test(path) ? "en" : "de";
  const t = ui(lang).notFound;
  return (
    <Page lang={lang} route={null} cta={false}>
      <title>{`${t.title} | VELNORA`}</title>
      <div className="wrap flex min-h-[80svh] flex-col justify-center pt-28 pb-16">
        <div aria-hidden="true" className="mb-10 flex items-end gap-3">
          <span className="text-[clamp(6rem,20vw,13rem)] leading-[0.8] font-semibold tracking-tighter">4</span>
          <span className="mb-[0.3rem] h-[clamp(3rem,10vw,6.5rem)] w-[clamp(3rem,9vw,6rem)] -translate-y-[35%] -skew-x-[25deg] bg-blue" />
          <span className="text-[clamp(6rem,20vw,13rem)] leading-[0.8] font-semibold tracking-tighter">4</span>
        </div>
        <h1 className="t-h1">{t.title}</h1>
        <p className="t-lead mt-4 max-w-xl">{t.text}</p>
        <div className="mt-8 flex flex-wrap gap-3"><Btn to={href(lang, "home")}>{t.home}</Btn><Btn to={href(lang, "services")} kind="line">{t.services}</Btn></div>
      </div>
    </Page>
  );
}
