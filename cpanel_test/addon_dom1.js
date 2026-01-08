// ===============================
// LOAD DOMAINS FROM sessionStorage AND APPEND
// ===============================
window.addEventListener('DOMContentLoaded', () => {
    const domainRows = document.getElementById('domainRows');
    const domains = JSON.parse(sessionStorage.getItem('domains')) || [];

    domains.forEach(domain => {
        const row = document.createElement('div');
        row.className = 'domain-row';
        row.innerHTML = `
            <div class="domain-item domain-name">${domain.name}</div>
            <div class="domain-item document-root" style="display: flex; align-items: center; gap: 5px;">
                <img src="cpanel project logo/home-icon.svg" alt="Home" class="home-icon" />
                /public_html/${domain.name}
            </div>
            <div class="domain-item redirects" style="margin-left: 30px;">${domain.redirects}</div>
            <div class="domain-item force-https" style="display: flex; align-items: center; gap: 5px; margin-left: 30px;">
                <label class="switch">
                    <input type="checkbox" ${domain.forceHttps ? 'checked' : ''}>
                    <span class="slider"></span>
                </label>
                <span class="off-label">${domain.forceHttps ? 'On' : 'Off'}</span>
            </div>
            <div class="domain-item actions" style = "padding-left: 20px;">
                <button class="action-btn manage-btn">Manage</button>
                <button class="action-btn create-email-btn">Create Email</button>
            </div>
        `;
        domainRows.appendChild(row);
    });
});
