/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

(function () {
    'use strict';

    function buildNotice() {
        var wrapper = document.createElement('div');
        wrapper.className = 'site-search-docs-link-notice alert alert-info';

        var text = document.createElement('span');
        text.textContent = _pk_translate('SiteSearchDocsLink_Description') + ' ';

        var link = document.createElement('a');
        link.href = 'https://matomo.org/guide/reports/site-search/';
        link.target = '_blank';
        link.rel = 'noreferrer noopener';
        link.textContent = _pk_translate('SiteSearchDocsLink_LinkLabel');

        wrapper.appendChild(text);
        wrapper.appendChild(link);

        return wrapper;
    }

    function findAnchorField(root) {
        return root.querySelector(
            '[name="sitesearch"], [name="useDefaultSiteSearchParams"], [name="sitesearch_keyword_parameters"]'
        );
    }

    function injectNotice(root) {
        var anchorField = findAnchorField(root);
        if (!anchorField) {
            return;
        }

        var formGroup = anchorField.closest('.form-group');
        if (!formGroup || formGroup.parentNode.querySelector('.site-search-docs-link-notice')) {
            return;
        }

        if (formGroup.nextSibling) {
            formGroup.parentNode.insertBefore(buildNotice(), formGroup.nextSibling);
        } else {
            formGroup.parentNode.appendChild(buildNotice());
        }
    }

    function injectAll() {
        document.querySelectorAll('.site.editingSite').forEach(injectNotice);
    }

    function init() {
        injectAll();

        if (typeof MutationObserver === 'undefined') {
            return;
        }

        new MutationObserver(function () {
            injectAll();
        }).observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}());
