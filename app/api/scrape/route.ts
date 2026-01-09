import { SubjectFAQ } from "@/types";
import { chromium } from "playwright";

const URL = "https://www.awesomebank.com.ph/help";

export async function POST() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const scrapedData: SubjectFAQ[] = [];

  try {
    await page.goto(URL);
    await page.waitForSelector('ul[data-testid="faqSidebarItems"]');

    const anchors = await page.$$('ul[data-testid="faqSidebarItems"] a');

    for (const anchor of anchors) {
      const id = await anchor.getAttribute("id");
      if (id && id.startsWith("#")) {
        await anchor.click();

        try {
          await page.waitForSelector(".styles_text__bJOis", { timeout: 5000 });
        } catch (error) {
          console.error(error);
          console.warn(`Title element not found for anchor ${id}`);
          continue;
        }
        const title =
          (await page.$eval(".styles_text__bJOis", (el) =>
            (el.textContent || "").trim(),
          )) || "Untitled";

        const subjectObj: SubjectFAQ = {
          subject: title,
          faqs: [],
        };

        const faqContainer = await page.$('[data-testid="faqDropdown"]');
        if (!faqContainer) {
          continue;
        }
        const faqItems = await faqContainer.$$(
          'div[data-testid="faqDropdownItem"]',
        );

        for (const faqItem of faqItems) {
          const faqId = (await faqItem.getAttribute("id")) || "unknown-faq";
          console.log(`Processing FAQ item: ${faqId}`);

          try {
            await faqItem.click();
          } catch (err) {
            console.error(`Error clicking FAQ item ${faqId}: ${err}`);
            continue;
          }

          try {
            await faqItem.waitForSelector(".styles_markdownBody__liKSi", {
              timeout: 5000,
            });
          } catch (err) {
            console.error(err);
            console.warn(`Answer not found for FAQ item ${faqId}`);
            continue;
          }

          let question: string;
          try {
            question = await faqItem.$eval(
              ".styles_dropdownHeader__ywYAo .styles_question__3uyOP",
              (el) => (el.textContent || "").trim(),
            );
          } catch (err) {
            console.error(
              `Failed to extract question for FAQ item ${faqId}: ${err}`,
            );
            continue;
          }

          let answer: string;
          try {
            answer = await faqItem.$eval(".styles_markdownBody__liKSi", (el) =>
              (el.textContent || "").trim(),
            );
          } catch (err) {
            console.error(
              `Failed to extract answer for FAQ item ${faqId}: ${err}`,
            );
            continue;
          }

          subjectObj.faqs.push({ question, answer });
        }

        scrapedData.push(subjectObj);
      }
    }
  } catch (err) {
    console.error(`Error during execution: ${err}`);
    throw new Error(`Error during execution: ${err}`);
  } finally {
    await browser.close();
  }

  return Response.json(scrapedData);
}
