import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubjectFAQ } from "@/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function SubjectCard({ subject, faqs }: SubjectFAQ) {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-sky-600">{subject}</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem value={faq.question} key={faq.question}>
              <AccordionTrigger className="font-bold">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
