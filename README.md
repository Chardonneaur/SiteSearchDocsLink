# SiteSearchDocsLink

Adds a documentation link for alternative internal site search tracking methods directly in the measurable settings UI.

> **Warning**
>
> This plugin is experimental and was coded using [Claude Code](https://claude.ai).
> It is provided without any warranty regarding quality, stability, or performance.
> This is a community project and is not officially supported by Matomo.

## Description

When editing a site in Administration → Websites, Matomo shows site search configuration fields. This plugin injects a contextual notice with a link to the official Matomo site search documentation, making it easier to discover alternative tracking methods (e.g. for search engines that do not pass keywords in the URL).

Addresses: [matomo-org/matomo#22819](https://github.com/matomo-org/matomo/issues/22819)

## Requirements

- Matomo >= 5.0
- PHP >= 8.1

## Installation

### Manual Installation
1. Download the latest release from GitHub
2. Extract to your `matomo/plugins/` directory as `SiteSearchDocsLink/`
3. Activate the plugin in Administration → Plugins

## License

GPL v3+. See [LICENSE](LICENSE) for details.
