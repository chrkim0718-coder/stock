import React from 'react'
import { BookOpen } from 'lucide-react'

export const NOVEL_URL = 'https://quarterfull.io/novel/vJ4openxgnRb7Az1'

/** A single, non-overlay house promotion, separate from AdSense. */
export const NovelPromoBanner: React.FC = () => (
  <a
    className="novel-promo"
    href={NOVEL_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="주식 회귀 소설 나만 아는 코스피, 무료 1화 읽기 (새 탭)"
  >
    <span className="novel-promo-label"><BookOpen size={14} aria-hidden="true" /> 웹소설</span>
    <span className="novel-promo-title">나만 아는 코스피</span>
    <span className="novel-promo-description">실제 시세를 바탕으로 쓴 주식 회귀 소설</span>
    <span className="novel-promo-cta">무료 1화 읽기 <span aria-hidden="true">›</span></span>
  </a>
)
