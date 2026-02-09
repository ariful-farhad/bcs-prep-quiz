import connectDB from '@/lib/db';

import { notFound } from 'next/navigation';
import QuizClient from './QuizClient';
import { Subject } from '@/lib/models/Subject';

// Hardcode valid slugs for strict validation
const VALID_SLUGS = [
  'bengali-literature',
  'english-literature',
  'bangladesh-affairs',
  'international-affairs',
  'geography-environment',
  'general-science',
  'computer-it',
  'math-reasoning',
  'mental-ability',
  'ethics-governance',
];

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // 1. Strict Validation: Check if the slug exists in our hardcoded list
  if (!VALID_SLUGS.includes(id)) {
    notFound(); // Triggers the default 404 page
  }

  await connectDB();

  // 2. Fetch from Database
  const subjectData = await Subject.findOne({ slug: id })
    .populate('topics')
    .lean();

  if (!subjectData) {
    notFound();
  }

  const serializedSubject = JSON.parse(JSON.stringify(subjectData));

  return <QuizClient subject={serializedSubject} />;
}
