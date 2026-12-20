# CLIP STUDIO ASSETS – Always English

A Tampermonkey userscript that opens CLIP STUDIO ASSETS links in English. When you follow a Japanese tutorial or a link shared by an artist, you land on the same material in the English interface.

## Installation

1. Install [Tampermonkey](https://www.tampermonkey.net/) in your browser.
2. Open [ClipStudio-English.user.js](https://raw.githubusercontent.com/angelika3377/CLIP-STUDIO-assets-automatic-link-redirect/main/ClipStudio-English.user.js) and choose **Install** in Tampermonkey.
3. Open the Japanese link below to test the redirect. If the page is already open, refresh it.

## Example

[Japanese material page](https://assets.clip-studio.com/ja-jp/detail?id=2066054) → [English material page](https://assets.clip-studio.com/en-us/detail?id=2066054)

## How it works

The script runs at document start on `assets.clip-studio.com`. It replaces a leading language and region code such as `/ja-jp/` or `/ko-kr/` with `/en-us/`. Material IDs, search parameters and URL fragments stay intact. English URLs and paths without a matching language code are left alone.

The redirect replaces the current history entry so the Back button returns to the previous page. The script makes no external API calls and stores no data.

To browse in another language, disable **CLIP STUDIO ASSETS – Always English** in Tampermonkey. The script changes the site language only. It does not translate text embedded in images or downloaded materials.
