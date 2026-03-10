<?php

/**
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

namespace Piwik\Plugins\SiteSearchDocsLink;

class SiteSearchDocsLink extends \Piwik\Plugin
{
    public function registerEvents(): array
    {
        return [
            'AssetManager.getJavaScriptFiles' => 'getJsFiles',
            'Translate.getClientSideTranslationKeys' => 'getClientSideTranslationKeys',
        ];
    }

    public function getJsFiles(array &$jsFiles): void
    {
        $jsFiles[] = 'plugins/SiteSearchDocsLink/javascripts/SiteSearchDocsLink.js';
    }

    public function getClientSideTranslationKeys(array &$translationKeys): void
    {
        $translationKeys[] = 'SiteSearchDocsLink_Description';
        $translationKeys[] = 'SiteSearchDocsLink_LinkLabel';
    }
}
