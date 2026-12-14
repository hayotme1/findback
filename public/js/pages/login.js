document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const alertBox = document.getElementById('alert');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const { token, user } = await api('/auth/login', { method: 'POST', body: Object.fromEntries(new FormData(form)) });
      Auth.save(token, user);
      flash(t('toast.welcome', { name: user.full_name.split(' ')[0] }));
      const next = qs('next');
      location.href = next && next.startsWith('/') && !next.startsWith('//') ? next : '/';
    } catch (err) {
      showAlert(alertBox, errorText(err));
    }
  });
});
