import StudentSurveyForm from '@/components/StudentSurveyForm';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <>
      <ThemeToggle />
      <StudentSurveyForm />
    </>
  );
}
