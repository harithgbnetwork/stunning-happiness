// ===============================
// AUTO-FILL SUBDOMAIN AND DOCUMENT ROOT
// ===============================
const domainInput = document.querySelector('.domain-input');
const pathInput = document.querySelector('.path-dynamic');
const subdomainInput = document.querySelector('.subdomain-input');

let pathModifiedManually = false;

// Detect if user manually types in Document Root
pathInput.addEventListener('input', () => {
    pathModifiedManually = !!pathInput.value;
});

// Mirror Domain to Subdomain and optionally to Document Root
domainInput.addEventListener('input', () => {
    if (!pathModifiedManually) {
        pathInput.value = domainInput.value || '';
    }
    subdomainInput.value = domainInput.value ? domainInput.value.split('.')[0] : '';
});

// ===============================
// INFO PANEL ON HOVER FOR CHECKBOX
// ===============================
const checkboxWraps = document.querySelectorAll('.checkbox-wrap');

checkboxWraps.forEach(wrapper => {
    const infoPanel = wrapper.querySelector('.info-panel');
    wrapper.addEventListener('mouseenter', () => {
        infoPanel.style.display = 'block';
    });
    wrapper.addEventListener('mouseleave', () => {
        infoPanel.style.display = 'none';
    });
});

// ===============================
// SUBMIT DOMAIN DATA
// ===============================
const submitBtn = document.querySelector('.primary-btn');
const submitAndCreateAnotherBtn = document.querySelector('.secondary-btn');

function saveDomainAndOptionallyRedirect(redirect = true) {
    const domainName = domainInput.value.trim() || 'Unnamed Domain';
    const documentRoot = pathInput.value.trim() || 'home/public_html';
    const subdomain = subdomainInput.value.trim() || '';

    // Validate domain: must have a valid TLD (2-24 letters)
    const tldRegex = /^[a-zA-Z0-9-]+\.[a-zA-Z]{2,24}$/;
    if (!tldRegex.test(domainName)) {
        // Invalid domain: refresh page
        window.location.reload();
        return;
    }

    const domainData = {
        name: domainName,
        documentRoot: documentRoot,
        redirects: 'Not Redirected',
        forceHttps: false,
        subdomain: subdomain
    };

    // Retrieve existing domains from sessionStorage
    let domains = JSON.parse(sessionStorage.getItem('domains')) || [];

    // Add new domain
    domains.push(domainData);

    // Save back to sessionStorage
    sessionStorage.setItem('domains', JSON.stringify(domains));

    if (redirect) {
        window.location.href = 'addon_domain1.html';
    } else {
        // Clear inputs for next entry
        domainInput.value = '';
        pathInput.value = '';
        subdomainInput.value = '';
        pathModifiedManually = false;
    }
}

// Attach event listeners
submitBtn.addEventListener('click', () => saveDomainAndOptionallyRedirect(true));
submitAndCreateAnotherBtn.addEventListener('click', () => saveDomainAndOptionallyRedirect(false));
