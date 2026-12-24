import { Download } from 'lucide-react'

const available = new Set(['cx10', 'cx300', 'cx400', 'cx600', 'cx800', 'aion', 'hx3', 'hx5'])

export default function BrochureLink({ model, blue = false }: { model: string; blue?: boolean }) {
  if (!available.has(model)) return null

  return (
    <a
      href={`/documents/${model}-brochure.pdf`}
      download={`AUREX-${model.toUpperCase()}-Brochure.pdf`}
      className={`mt-5 inline-flex max-w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-md transition-colors sm:text-base lg:mt-0 ${blue ? 'bg-[#1646AF] text-white hover:bg-[#133C99]' : 'bg-white text-[#1646AF] hover:bg-blue-50'}`}
    >
      <Download size={19} aria-hidden="true" />
      Download Brochure (PDF)
    </a>
  )
}
