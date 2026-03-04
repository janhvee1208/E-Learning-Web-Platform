import { useCourses } from '../context/CourseContext';

export const useFilter = () => {
  const { courses, searchQuery } = useCourses();

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return filteredCourses;
};