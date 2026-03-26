import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Header } from "@/components/layout/Header";

export default function MethodologyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="container mx-auto max-w-4xl py-12 px-4 font-body">
          <header className="mb-12 text-center">
            <h1 className="font-headline text-5xl font-bold text-primary">
              Our Zakat Methodology
            </h1>
            <p className="mt-4 text-xl text-muted-foreground">
              Transparency in calculating your sacred duty.
            </p>
          </header>

          <article className="prose prose-lg dark:prose-invert mx-auto max-w-none text-foreground/90">
            <section id="what-is-zakat" className="mb-16">
              <h2 className="font-headline text-3xl text-foreground">What is Zakat?</h2>
              <p>
                Zakat, one of the five pillars of Islam, is a mandatory act of
                charity and a form of worship. It is the purification of wealth
                and a means of ensuring social justice and economic balance within
                the Muslim community. The Quran and the Sunnah of the Prophet
                Muhammad (peace be upon him) provide clear guidance on its
                obligation and distribution.
              </p>
              <blockquote className="border-l-4 border-primary bg-muted/20 p-4 my-6 italic">
                <p>
                  "Take, [O, Muhammad], from their wealth a charity by which you
                  purify them and cause them increase, and invoke [Allah's
                  blessings] upon them. Indeed, your invocations are a source of
                  reassurance for them. And Allah is Hearing and Knowing."
                </p>
                <cite className="block text-right not-italic text-sm text-muted-foreground mt-2">— Quran, 9:103</cite>
              </blockquote>
              <p>
                The collected Zakat is distributed to specific categories of
                recipients, as detailed in Surah At-Tawbah:
              </p>
              <blockquote className="border-l-4 border-accent bg-muted/20 p-4 my-6 italic">
                <p>
                  "Zakat expenditures are only for the poor and for the needy and
                  for those employed to collect [zakat] and for bringing hearts
                  together [for Islam] and for freeing captives [or slaves] and
                  for those in debt and for the cause of Allah and for the
                  [stranded] traveler - an obligation [imposed] by Allah. And
                  Allah is Knowing and Wise."
                </p>
                <cite className="block text-right not-italic text-sm text-muted-foreground mt-2">— Quran, 9:60</cite>
              </blockquote>
            </section>

            <section id="nisab" className="mb-16">
              <h2 className="font-headline text-3xl text-foreground">The Nisab Threshold</h2>
              <p>
                Nisab is the minimum amount of wealth a Muslim must own for one
                lunar year before they are obligated to pay Zakat. This threshold
                ensures that Zakat is only paid by those who have wealth beyond
                their basic needs. The Nisab was established by the Prophet
                Muhammad (ﷺ) based on the value of gold or silver.
              </p>
              <ul>
                <li>
                  <strong>Gold Nisab:</strong> 85 grams of pure gold.
                </li>
                <li>
                  <strong>Silver Nisab:</strong> 595 grams of pure silver.
                </li>
              </ul>
              <p>
                The choice between the gold and silver standard can have a
                significant impact on when Zakat becomes due, as the value of
                silver is currently much lower than that of gold.
              </p>
            </section>

            <section id="fiqh-differences" className="mb-16">
              <h2 className="font-headline text-3xl text-foreground">
                Differences Among Fiqh Schools
              </h2>
              <p>
                While the core principles of Zakat are universally agreed upon,
                there are minor differences in the detailed application among the
                major schools of Islamic law (Madhahib). Taharah allows you to
                calculate according to your preferred school of thought.
              </p>
              <div className="my-6 overflow-x-auto rounded-lg border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bold">Ruling</TableHead>
                      <TableHead className="font-bold">Hanafi</TableHead>
                      <TableHead className="font-bold">Shafi'i, Maliki, Hanbali</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Nisab Standard</TableCell>
                      <TableCell>
                        Traditionally use the Silver standard, which is more
                        beneficial to the poor. Gold can also be used.
                      </TableCell>
                      <TableCell>
                        Primarily use the Gold standard.
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Zakat on Personal Jewelry</TableCell>
                      <TableCell>
                        Zakat is due on all gold and silver, including jewelry worn
                        for personal adornment.
                      </TableCell>
                      <TableCell>
                        Zakat is not due on jewelry intended for personal use.
                      </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>Zakat on Business Assets</TableCell>
                        <TableCell>
                            Zakat is due on all trading goods, receivables, and cash, minus short-term liabilities.
                        </TableCell>
                        <TableCell>
                            Generally similar to Hanafi, with some variations on calculating liabilities.
                        </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </section>
            
            <section id="asset-rulings" className="mb-16">
                <h2 className="font-headline text-3xl text-foreground">Rulings on Modern Asset Classes</h2>
                <p>Applying classical Zakat principles to modern financial instruments requires scholarly interpretation (Ijtihad). Here is how Taharah handles these assets based on contemporary scholarly opinions.</p>
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-xl font-headline">Stocks & Shares</AccordionTrigger>
                        <AccordionContent className="prose-base dark:prose-invert pl-2">
                            <p>Zakat on stocks depends on the holder's intention:</p>
                            <ul>
                                <li><strong>For Trading (Short-Term):</strong> If stocks are bought with the clear intention to resell for a quick profit, Zakat is due on the full market value of the portfolio at the end of the Zakat year. This is the consensus view and the default for the Hanafi school.</li>
                                <li><strong>For Investment (Long-Term Growth/Dividends):</strong> If stocks are held for long-term growth and to receive dividends, there are two common views:
                                    <ol>
                                        <li><strong>Full Market Value:</strong> Some scholars maintain that the entire market value is zakatable.</li>
                                        <li><strong>Underlying Zakatable Assets:</strong> Other contemporary scholars, including those referenced by AAOIFI (Accounting and Auditing Organization for Islamic Financial Institutions), permit calculating Zakat on the underlying zakatable assets of the company (e.g., cash, inventory) which is often estimated at 25% of the market value. Taharah provides this option for non-Hanafi schools.</li>
                                    </ol>
                                </li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-xl font-headline">Cryptocurrency</AccordionTrigger>
                        <AccordionContent className="prose-base dark:prose-invert pl-2">
                            <p>The Zakat treatment of cryptocurrency is a topic of ongoing discussion. The ruling often depends on the nature and purpose of the specific token.</p>
                            <ul>
                                <li>If treated like currency and held for trading, the full market value is subject to Zakat, similar to stocks held for trading.</li>
                                <li>If held as a long-term store of value (like gold), its full value is added to your zakatable wealth.</li>
                                <li>The underlying technology and purpose of the coin matter. Coins involved in non-Sharia-compliant activities (e.g., gambling, interest) are not permissible to hold, and any gains must be purified. Taharah applies the same calculation methods to crypto as it does for stocks.</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-xl font-headline">Retirement Accounts (401k, IRA)</AccordionTrigger>
                        <AccordionContent className="prose-base dark:prose-invert pl-2">
                            <p>Zakat on retirement accounts depends on accessibility and control.</p>
                             <ul>
                                <li><strong>Pre-Retirement:</strong> According to the Fiqh Council of North America and other bodies, Zakat is due annually on the portion of the fund that you could access, even if it incurs a penalty. Taharah calculates this by deducting the early withdrawal penalty percentage from the total value.</li>
                                <li><strong>Post-Retirement:</strong> Once you reach retirement age and have full, penalty-free access to the funds, Zakat is due on the entire accessible amount each year.</li>
                            </ul>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </section>


            <section id="our-methodology" className="mb-16">
              <h2 className="font-headline text-3xl text-foreground">Our Calculation Engine</h2>
              <p>
                Taharah aims for maximum transparency and adherence to scholarly
                opinions. When you use our "Advanced Fiqh Rules", the calculator
                applies the specific rulings you've selected. For example:
              </p>
              <ul>
                  <li>If you select the **Hanafi** school, the Nisab will default to the silver standard, and personal gold/silver will be included in your assets unless you specifically exempt it (a flexibility within the school).</li>
                  <li>If you select **Shafi'i, Maliki, or Hanbali**, the Nisab defaults to the gold standard, and you have the option to calculate Zakat on stocks based on 25% of their value if held for long-term investment.</li>
              </ul>
              <p>When "Advanced Fiqh Rules" are off, the calculator uses a simplified, more generalized modern approach: gold standard for Nisab and Zakat on the full market value of all growth assets.</p>
            </section>

             <section id="sources" className="mb-16">
                <h2 className="font-headline text-3xl text-foreground">Scholarly Sources</h2>
                <p>Our methodology is informed by the work of classical scholars and contemporary Fiqh councils, including:</p>
                <ul>
                    <li>The Quran and the Sunnah.</li>
                    <li>Classical Fiqh texts from the four major schools of thought.</li>
                    <li>Resolutions from the Fiqh Council of North America (FCNA).</li>
                    <li>Standards from the Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI).</li>
                    <li>Writings of scholars like Sheikh Yusuf al-Qaradawi and Mufti Taqi Usmani on modern Zakat issues.</li>
                </ul>
            </section>

            <section id="disclaimer" className="mb-16 border-t pt-8 text-center text-sm text-muted-foreground">
              <h3 className="font-headline text-xl text-foreground mb-4">Disclaimer</h3>
              <p>
                Taharah is a tool designed to assist you in calculating your Zakat
                based on established Islamic principles. It is not a substitute for
                seeking knowledge or consulting with a qualified local scholar.
                Fiqh rulings can be nuanced, and specific personal or financial
                situations may require direct scholarly guidance. May Allah accept
                our efforts and our Zakat.
              </p>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}
