import perspectiveImage from '../assets/images/journal/perspective.webp'
import visualStudiesImage from '../assets/images/journal/visual-studies.webp'
import chapterImage from '../assets/images/journal/chapter-002.webp'
import marginsImage from '../assets/images/journal/margins.webp'

export const JOURNAL_ENTRIES = [
  {
    slug: 'perspective',
    category: 'Perspective',
    title: 'On being unfinished',
    image: perspectiveImage,
    imageAlt: 'A blurred portrait wearing the Rest of Tale Unfinished T-shirt',
    body: 'A collection of thoughts about identity, growth, uncertainty, and the things we are still trying to understand.',
    paragraphs: [
      'We often grow up believing that life is a process of becoming someone — that eventually, everything will make sense, every question will have an answer, and every unfinished part of ourselves will find its place. But perhaps being unfinished is not something we need to overcome.',
      'We are constantly changing, shaped by experiences, mistakes, memories, and decisions we have yet to make. There is no final version of ourselves waiting at the end. Only different versions, existing at different moments in time.',
      'This space explores the beauty of uncertainty, the freedom of not having everything figured out, and the idea that becoming is just as meaningful as arriving.',
    ],
  },
  {
    slug: 'visual-studies',
    category: 'Visual Studies',
    title: 'Grain, concrete, light',
    image: visualStudiesImage,
    imageAlt: 'Close-up of a Rest of Tale woven label on black fabric',
    body: 'An archive of visual experiments, textures, references, and observations that shape the visual language of Rest of Tale.',
    paragraphs: [
      'We find meaning in things that are often overlooked. The texture of an aging wall, the grain of an old photograph, sunlight passing through an unfinished building, or the quiet presence of nature reclaiming something abandoned.',
      'Our visual direction is built around contrasts: organic and industrial, delicate and rough, structured and accidental. We are interested in imperfections not as decorative elements, but as traces of time and existence.',
      'Every image, material, color, and composition becomes part of a larger visual conversation. This is where ideas are collected, tested, questioned, and translated into something tangible.',
    ],
  },
  {
    slug: 'chapter-002',
    category: 'Campaign Notes',
    title: 'Chapter 002: behind Unfinished',
    image: chapterImage,
    imageAlt: 'A monochrome campaign collage for Rest of Tale',
    body: 'A closer look into the ideas, stories, and creative decisions behind each Rest of Tale collection.',
    paragraphs: [
      'UNFINISHED began with a simple observation: there are parts of ourselves that never seem to reach a conclusion. Thoughts left unspoken, plans that changed direction, and versions of ourselves that no longer exist but continue to shape who we are.',
      'The collection was created around the idea of embracing the incomplete. Rather than presenting perfection, we wanted to create something that feels honest, expressive, and open to interpretation.',
      'From the initial concept and design development to fabric selection, graphic experiments, styling, and campaign production, every decision carries a piece of the original thought.',
      'This chapter documents the process behind the collection — including the experiments, unexpected outcomes, and details that might otherwise remain unseen.',
    ],
  },
  {
    slug: 'margins',
    category: 'Margins',
    title: 'Small reflections',
    image: marginsImage,
    imageAlt: 'The Unfinished T-shirt presented against a concrete texture',
    body: 'Small reflections, personal notes, and fragments of thoughts that do not always need a complete explanation.',
    paragraphs: [
      'Not every thought needs to become an essay. Some are better left as a sentence, a question, or a passing observation.',
      'Margins is a space for the little things that exist outside the main story. The things we write in the corner of a page, the thoughts that come to us unexpectedly, and the feelings we cannot quite put into words.',
      'Some entries might be about everyday experiences. Others might be about time, relationships, creativity, or simply learning to accept the person we are becoming.',
      'There is no particular order, no fixed subject, and no need for a conclusion. Just fragments of thoughts, collected along the way.',
    ],
  },
]
