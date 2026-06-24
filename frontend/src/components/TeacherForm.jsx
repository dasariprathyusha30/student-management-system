function TeacherForm() {
  return (
    <form className="form">
      <input type="text" placeholder="Teacher Name" />

      <input type="email" placeholder="Email" />

      <input type="text" placeholder="Subject" />

      <button>Add Teacher</button>
    </form>
  );
}

export default TeacherForm;