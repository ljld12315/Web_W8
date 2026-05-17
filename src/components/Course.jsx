function Course({ course, isSelected, onSelect }) {
  return (
    <li
      onClick={onSelect}
      className={isSelected ? "course-item selected" : "course-item"}
      style={{
        cursor: "pointer",
        fontWeight: isSelected ? "bold" : "normal"
      }}
    >
      {course.id} - {course.title}
    </li>
  );
}

export default Course;
