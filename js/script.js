function showLoginForm(role) {
  const roleSection = document.getElementById('role-select');
  const loginSection = document.getElementById('login-forms');
  const loginTitle = document.getElementById('login-title');
  const roleInput = document.getElementById('roleInput');

  const roleMap = {
    admin: "Admin",
    teacher: "Teacher",
    student: "Student"
  };

  loginTitle.textContent = `${roleMap[role]} Login`;
  roleInput.value = role;

  roleSection.style.display = 'none';
  loginSection.style.display = 'block';
}

document.getElementById('back-btn').addEventListener('click', () => {
  document.getElementById('login-forms').style.display = 'none';
  document.getElementById('role-select').style.display = 'block';
});

function handleLogin(event) {
  event.preventDefault();
  const role = document.getElementById('roleInput').value;

  if (role === 'admin') {
    window.location.href = 'admin/admin.html';
  } else if (role === 'teacher') {
    window.location.href = 'teacher/teacher.html';
  } else if (role === 'student') {
    window.location.href = 'student/student.html';
  }
}
