import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({
  label: z.string(),
  url: z.string(),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    // 카드에 보일 1~2문장 요약
    summary: z.string(),
    // 기간: "2025.03" 형식 문자열. end가 없으면 "진행 중"으로 표시
    period: z.object({
      start: z.string(),
      end: z.string().optional(),
    }),
    // 프로젝트에서 맡은 역할
    role: z.string(),
    tags: z.array(z.string()).default([]),
    // 대표 미디어. 영상은 짧은 mp4 권장, poster는 영상 로딩 전 보여줄 이미지
    media: z
      .object({
        type: z.enum(['video', 'image']),
        src: z.string(),
        poster: z.string().optional(),
        alt: z.string().default(''),
      })
      .optional(),
    links: z.array(link).default([]),
    // true면 강조 배경으로 표시
    featured: z.boolean().default(false),
    // 작은 숫자가 위로 감
    order: z.number().default(100),
    // true면 /projects/<파일명>/ 상세 페이지 생성 (본문 마크다운이 상세 내용)
    hasDetail: z.boolean().default(false),
    // true면 사이트에 표시하지 않음 (작성 중인 항목 보관용)
    draft: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number().optional(),
    status: z.enum(['준비 중', '투고', '심사 중', '게재']),
    links: z.array(link).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, publications };
