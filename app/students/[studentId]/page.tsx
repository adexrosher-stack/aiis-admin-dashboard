"use client"

import { useRouter } from 'next/router';

export default function StudentDetailsPage() {
  const router = useRouter();
  const { studentId } = router.query; // This will match the 'studentId' from the URL

  // Type assertion to make TypeScript happy
  const studentIdString = typeof studentId === 'string' ? studentId : '';

  return (
    <div>
      <h1>Student Details for ID: {studentIdString}</h1>
      {/* Render your student details based on the `studentId` */}
    </div>
  );
}
