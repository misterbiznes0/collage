function openTab(id, button) {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelectorAll('nav button').forEach(btn => {
        btn.classList.remove('active');
    });

    document.getElementById(id).classList.add('active');
    button.classList.add('active');
}
