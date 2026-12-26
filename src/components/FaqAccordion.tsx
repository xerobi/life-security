import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

// A React wrapper: the accordion parts share context, so they must render inside one component tree.
export function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <Accordion>
      {items.map((f, n) => (
        <AccordionItem key={f.question} value={`faq-${n}`}>
          <AccordionTrigger>{f.question}</AccordionTrigger>
          <AccordionContent>{f.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
