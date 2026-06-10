import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import careerMarkdown from '@/content/career.md?raw'
import { Button } from '@/components/ui/button'

export function CareerDescriptionPage() {
  return (
    <main className="bg-background min-h-screen pt-14">
      <section className="border-border border-b bg-neutral-950 text-white">
        <div className="site-container grid gap-6 py-16 md:py-20">
          <Button className="w-fit text-white" variant="ghost" asChild>
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              돌아가기
            </Link>
          </Button>
          <div className="grid gap-4">
            <p className="text-primary text-sm font-bold">Markdown Resume</p>
            <h1 className="text-4xl leading-tight font-black md:text-6xl">
              경력기술서
            </h1>
            <p className="max-w-3xl text-base leading-8 text-white/78 md:text-lg">
              경력, 성과, 역할, 기술 스택을 Markdown 문서 형식으로 정리했습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="section-band">
        <article className="site-container">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({ children }) => (
                <h1 className="border-border mb-8 border-b pb-4 text-3xl font-black">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mt-12 mb-5 text-2xl font-black">{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 className="mt-8 mb-3 text-xl font-black">{children}</h3>
              ),
              p: ({ children }) => (
                <p className="text-muted-foreground mb-4 leading-8">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="text-muted-foreground marker:text-primary mb-6 grid list-disc gap-2 pl-6 leading-8">
                  {children}
                </ul>
              ),
              li: ({ children }) => <li>{children}</li>,
              strong: ({ children }) => (
                <strong className="text-foreground font-black">
                  {children}
                </strong>
              ),
              hr: () => <hr className="border-border my-10" />,
              table: ({ children }) => (
                <div className="border-border mb-8 overflow-x-auto rounded-md border">
                  <table className="w-full min-w-[640px] border-collapse text-sm">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-secondary text-foreground">
                  {children}
                </thead>
              ),
              th: ({ children }) => (
                <th className="border-border border-b p-3 text-left font-black">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border-border text-muted-foreground border-t p-3 leading-7">
                  {children}
                </td>
              ),
            }}
          >
            {careerMarkdown}
          </ReactMarkdown>
        </article>
      </section>
    </main>
  )
}
