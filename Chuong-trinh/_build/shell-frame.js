  /* ---------- ĐĂNG KÝ: scroll-pinned framed reveal (same timing as the homepage form) ---------- */
  var fsec = document.getElementById('dang-ky'), frame = document.getElementById('frame');
  function formState() {
    if (!desktop.matches || reduce) { frame.removeAttribute('style'); return; }
    var r = fsec.getBoundingClientRect(), span = r.height - innerHeight, lead = innerHeight * .8;
    var p = clamp((lead - r.top) / (lead + span), 0, 1);            // starts while the section is still entering
    var a = ease(clamp(p / .5, 0, 1)), b = ease(clamp((p - .22) / .45, 0, 1));
    var st = frame.style;
    st.setProperty('--ct', lerp(12, 0, a).toFixed(2) + '%');
    st.setProperty('--cs', lerp(30, 0, a).toFixed(2) + '%');
    st.setProperty('--cb', lerp(12, 0, a).toFixed(2) + '%');
    st.setProperty('--fs', lerp(1.3, 1, a).toFixed(3));
    st.setProperty('--so', b.toFixed(3));
    st.setProperty('--ix', lerp(-115, 0, b).toFixed(2) + '%');
    st.setProperty('--fx', lerp(115, 0, b).toFixed(2) + '%');
    st.setProperty('--io', b.toFixed(3));
    var exit = clamp(-r.bottom / innerHeight + 1, 0, 1);
    st.setProperty('--py', (exit * 10).toFixed(2) + '%');
  }
