import { ArrowDown } from 'lucide-react'
import { motion } from 'motion/react'

import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[620px] items-center overflow-hidden bg-neutral-950 pt-14 text-white"
    >
      <motion.img
        animate={{ scale: 1 }}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        initial={{ scale: 1.06 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        src="/hero-workspace.jpg"
        alt=""
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-neutral-950/68" />
      <div className="site-container relative z-10 flex justify-center py-24 text-center">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="grid max-w-3xl gap-5"
          initial={{ opacity: 0, y: 26 }}
          transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
        >
          <p className="text-primary text-sm font-bold md:text-base">
            10년 차 소프트웨어 엔지니어
          </p>
          <h1 className="text-4xl leading-tight font-black md:text-6xl">
            김연호
          </h1>
          <p className="mx-auto max-w-2xl pt-3 text-xl font-bold text-white md:text-2xl">
            VoIP/IPCC, MSA 인프라, 실시간 이벤트 처리 시스템을 개발합니다.
          </p>
          <p className="mx-auto max-w-2xl text-base leading-8 text-white/82 md:text-lg">
            C++ 레거시 시스템 개선부터 Go/gRPC/Kafka 백엔드, Kubernetes GitOps
            배포 자동화, React 기반 협업 도구까지 운영 중인 시스템의 병목과 반복
            업무를 구조적으로 개선해왔습니다.
          </p>
          <Button className="mx-auto mt-4" asChild>
            <a href="#about">
              더 알아보기
              <ArrowDown aria-hidden="true" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
